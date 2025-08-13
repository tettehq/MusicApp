import React, { useEffect, useState } from "react";
import api from "../api";
import Player from "../components/Player";
export default function SongsPage() {
  const [songs, setSongs] = useState([]);
  const [index, setIndex] = useState(null);
  useEffect(() => {
    api
      .get("/songs/")
      .then((res) => setSongs(res.data))
      .catch((err) => console.error(err));
  }, []);
  return (
    <div>
      <div className="card">
        <h2>Tracks</h2>
        <ul>
          {songs.map((s, i) => (
            <li
              key={s.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "6px 0",
              }}
            >
              <div style={{ cursor: "pointer" }} onClick={() => setIndex(i)}>
                {s.title}{" "}
                <div style={{ color: "#888", fontSize: 12 }}>{s.artist}</div>
              </div>
              <div>
                <button onClick={() => setIndex(i)}>Play</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Player songs={songs} currentIndex={index} onIndexChange={setIndex} />
    </div>
  );
}
