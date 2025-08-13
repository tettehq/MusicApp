import React, { useEffect, useState } from "react";
import api from "../api"; // Axios instance for backend API requests
import Player from "../components/Player"; // Music player component

export default function PlaylistsPage() {
  // ----------------- STATE VARIABLES -----------------
  const [playlists, setPlaylists] = useState([]); // Stores all playlists from backend
  const [songs, setSongs] = useState([]); // Stores the songs currently loaded (from all songs from a playlist)
  const [pSongs, setPSongs] = useState([]); // Stores the songs currently loaded (from a playlist)
  const [name, setName] = useState(""); // Playlist name input value
  let [index, setIndex] = useState(0); // Index of the currently playing song
  const [selected, setSelected] = useState([]); // Stores IDs of songs selected for a new playlist

  // ----------------- FETCH PLAYLISTS & SONGS -----------------
  useEffect(() => {
    // Fetch playlists
    api
      .get("/playlists/")
      .then((res) => setPlaylists(res.data))
      .catch(() => {});

    // Fetch all available songs
    api
      .get("/songs/")
      .then((res) => setSongs(res.data))
      .catch(() => {});
  }, []);

  // ----------------- SELECT / DESELECT SONG FOR PLAYLIST -----------------
  function toggle(id) {
    // If song is already selected, remove it; otherwise, add it
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  // ----------------- CREATE NEW PLAYLIST -----------------
  async function create(e) {
    e.preventDefault(); // Prevent page reload on form submit
    try {
      // Send playlist name + selected song IDs to backend
      await api.post("/playlists/", { name, song_ids: selected });

      // Reset input fields after creation
      setName("");
      setSelected([]);

      // Refresh playlists from backend
      const res = await api.get("/playlists/");
      setPlaylists(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed");
    }
  }

  // ----------------- PLAY ENTIRE PLAYLIST -----------------
  function playPlaylist(playlist) {
    // Load playlist songs into player
    setPSongs(playlist.songs);
    setIndex(0); // Start from the first song
  }

  return (
    <div>
      {/* ---------- CREATE PLAYLIST FORM ---------- */}
      <div className="card">
        <h2>Create Playlist</h2>
        <form onSubmit={create}>
          {/* Playlist name input */}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Playlist name"
            required
          />

          {/* Song selection checkboxes */}
          <div style={{ marginTop: 8 }}>
            {songs.map((s) => (
              <div key={s.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={selected.includes(s.id)}
                    onChange={() => toggle(s.id)}
                  />{" "}
                  {s.title}
                </label>
              </div>
            ))}
          </div>

          {/* Create button */}
          <button type="submit">Create</button>
        </form>
      </div>

      {/* ---------- DISPLAY USER PLAYLISTS ---------- */}
      <div className="card">
        <h2>Your Playlists</h2>
        {playlists.map((p) => (
          <div key={p.id}>
            {/* Playlist name and play button */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "6px 0",
              }}
            >
              <strong>{p.name}</strong>
              <button onClick={() => playPlaylist(p)}>Play</button>
            </div>

            {/* List of songs inside the playlist */}
            <ul>
              {p.songs.map((s) => (
                <li key={s.id}>{s.title}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* ---------- PLAYER COMPONENT ---------- */}
      <Player songs={pSongs} currentIndex={index} onIndexChange={setIndex} />
    </div>
  );
}
