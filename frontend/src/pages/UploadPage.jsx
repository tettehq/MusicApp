import React, { useState, useRef } from "react";
import api from "../api"; // Axios instance with base URL and auth token setup

export default function UploadPage() {
  // State for form inputs
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [file, setFile] = useState(null);

  // Ref for the file input (to manually clear it after upload)
  const fileInputRef = useRef();

  // Handle form submission
  async function submit(e) {
    e.preventDefault();

    // Check if an audio file is selected
    if (!file) {
      alert("Please choose an audio file before uploading.");
      return;
    }

    // Prepare the form data for upload
    const fd = new FormData();
    fd.append("title", title);
    fd.append("artist", artist);
    fd.append("audio_file", file); // Must match your Django model field name

    try {
      // POST request to Django backend
      await api.post("/songs/", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Success message
      alert(
        "✅ Track uploaded successfully! Refresh the Songs page to see it."
      );

      // Clear form fields
      setTitle("");
      setArtist("");
      setFile(null);

      // Clear file input visually
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err) {
      console.error("Upload error:", err);
      alert(
        "❌ Upload failed — are you logged in and is your backend running?"
      );
    }
  }

  return (
    <div className="card">
      <h2>Upload New Track</h2>
      <form onSubmit={submit}>
        {/* Title input */}
        <div>
          <label>Title</label>
          <br />
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter song title"
            required
          />
        </div>

        {/* Artist input */}
        <div>
          <label>Artist</label>
          <br />
          <input
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            placeholder="Enter artist name"
          />
        </div>

        {/* File upload input */}
        <div>
          <label>Audio File</label>
          <br />
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*" // Accepts only audio files
            onChange={(e) => setFile(e.target.files[0])}
            required
          />
        </div>

        {/* Submit button */}
        <button type="submit" style={{ marginTop: "10px" }}>
          Upload
        </button>
      </form>
    </div>
  );
}
