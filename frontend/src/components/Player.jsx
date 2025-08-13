import React, { useEffect, useRef, useState } from "react";

export default function Player({ songs, currentIndex, onIndexChange }) {
  const audioRef = useRef(null); // Audio element
  const progressBarRef = useRef(null); // Progress bar container

  const [playing, setPlaying] = useState(false); // Is it playing?
  const [progress, setProgress] = useState(0); // % completed
  const [duration, setDuration] = useState(0); // Track length in seconds
  const isDraggingRef = useRef(false); // Use ref for dragging state

  // Get current song
  const song =
    songs && songs.length && currentIndex !== null ? songs[currentIndex] : null;

  /** Load a new song ONLY when the file URL changes */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (song && song.audio_file_url) {
      if (audio.src !== song.audio_file_url) {
        audio.src = song.audio_file_url;
        audio.load();
        audio
          .play()
          .then(() => setPlaying(true))
          .catch(() => setPlaying(false));
      }
    } else {
      audio.pause();
      setPlaying(false);
      setProgress(0);
    }
  }, [song?.audio_file_url]);

  /** Set up progress & duration tracking */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    function onTimeUpdate() {
      // Use the ref to check the dragging state
      if (audio.duration && !isDraggingRef.current) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    }

    function onLoadedMetadata() {
      setDuration(audio.duration || 0);
    }

    function onEnded() {
      handleNext();
    }

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, []); // Run this effect only once

  /**
   * Global mouse move and mouse up handlers for drag-seeking.
   */
  useEffect(() => {
    const bar = progressBarRef.current;
    const audio = audioRef.current;
    if (!bar || !audio) return;

    const onMouseMove = (e) => {
      if (!isDraggingRef.current) return;
      handleDrag(e);
    };

    const onMouseUp = (e) => {
      if (!isDraggingRef.current) return;
      handleDragEnd(e);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, [duration]); // Add duration to dependency array to get a fresh `duration` value

  /** Play/Pause toggle */
  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play();
      setPlaying(true);
    }
  }

  /** Previous track */
  function handlePrev() {
    if (!songs || songs.length === 0) return;
    onIndexChange((currentIndex - 1 + songs.length) % songs.length);
  }

  /** Next track */
  function handleNext() {
    if (!songs || songs.length === 0) return;
    onIndexChange((currentIndex + 1) % songs.length);
  }

  /** Jump to a position in the song */
  function seek(e) {
    const audio = audioRef.current;
    const bar = progressBarRef.current;
    if (!audio || !duration || !bar) return;

    const rect = bar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));

    audio.currentTime = percentage * duration;
    setProgress(percentage * 100);
  }

  /** Update visual progress while dragging */
  function handleDrag(e) {
    const bar = progressBarRef.current;
    if (!bar || !duration) return;

    const rect = bar.getBoundingClientRect();
    const moveX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, moveX / rect.width));

    setProgress(percentage * 100);
  }

  /** Set audio position when drag ends */
  function handleDragEnd(e) {
    const audio = audioRef.current;
    const bar = progressBarRef.current;
    if (!audio || !duration || !bar) return;

    isDraggingRef.current = false;

    const rect = bar.getBoundingClientRect();
    const releaseX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, releaseX / rect.width));

    audio.currentTime = percentage * duration;
    setProgress(percentage * 100);
  }

  return (
    <div className="card player">
      {/* Album / Song Info */}
      <div className="album">{song ? "Album" : "No song"}</div>
      <div style={{ flex: 1 }}>
        <div>
          <strong>{song ? song.title : "No track selected"}</strong>
        </div>
        <div style={{ color: "#bbb" }}>{song ? song.artist : ""}</div>

        {/* Controls */}
        <div style={{ marginTop: 12 }}>
          <button onClick={handlePrev}>⏮</button>
          <button onClick={togglePlay}>{playing ? "⏸" : "▶"}</button>
          <button onClick={handleNext}>⏭</button>
        </div>

        {/* Progress Bar (click + drag) */}
        <div
          ref={progressBarRef}
          className="progress"
          style={{
            marginTop: 12,
            position: "relative",
            height: "6px",
            background: "#ccc",
            cursor: "pointer",
          }}
          onClick={seek}
          onMouseDown={(e) => {
            isDraggingRef.current = true;
            handleDrag(e);
          }}
        >
          <div
            style={{
              width: progress + "%",
              height: "100%",
              background: "#4cafef",
            }}
          ></div>
        </div>
      </div>

      {/* Hidden audio element */}
      <audio ref={audioRef} />
    </div>
  );
}
