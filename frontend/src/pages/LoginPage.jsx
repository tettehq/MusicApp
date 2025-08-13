import React, { useState } from "react"; // Import React and useState hook for managing form state
import api from "../api"; // Axios instance or fetch wrapper for making API calls to the backend
import { useNavigate } from "react-router-dom"; // Hook to programmatically navigate to another route

export default function LoginPage() {
  // State variables to hold the form inputs for username and password
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // useNavigate lets us redirect the user after successful login
  const nav = useNavigate();

  // Function to handle form submission
  async function submit(e) {
    e.preventDefault(); // Prevent page refresh on form submit

    try {
      // Send POST request to backend to get JWT access & refresh tokens
      const res = await api.post("/token/", { username, password });

      // Save tokens in localStorage so the user stays logged in even after refreshing
      localStorage.setItem("access_token", res.data.access);
      localStorage.setItem("refresh_token", res.data.refresh);

      alert("Logged in"); // Simple alert for feedback (can be replaced with toast notification)

      // Redirect to home page after login
      nav("/");
    } catch (err) {
      // If login fails (wrong username/password), show error
      console.error(err);
      alert("Login failed");
    }
  }

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={submit}>
        {/* Username input */}
        <input
          value={username} // Controlled input bound to username state
          onChange={(e) => setUsername(e.target.value)} // Update state on typing
          placeholder="username"
          required // HTML5 validation to ensure it's not empty
        />

        {/* Password input */}
        <input
          type="password" // Hide characters for security
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
          required
        />

        {/* Submit button */}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
