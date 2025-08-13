import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import SongsPage from "./pages/SongsPage";
import UploadPage from "./pages/UploadPage";
import PlaylistsPage from "./pages/PlaylistsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
export default function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">MyPlayer</div>
        <nav>
          <Link to="/">Songs</Link>
          <Link to="/upload">Upload</Link>
          <Link to="/playlists">Playlists</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </aside>
      <main className="main">
        <Routes>
          <Route path="/" element={<SongsPage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/playlists" element={<PlaylistsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </main>
    </div>
  );
}
