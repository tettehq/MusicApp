import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // Router for handling navigation in a single-page app
import App from "./App"; // Main App component containing all pages & routes
import "./styles.css"; // Global CSS styles for the entire app

// Create a React root and render the application into the HTML element with id="root"
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* React.StrictMode helps find potential problems in development */}
    <BrowserRouter>
      {/* BrowserRouter enables navigation between pages without reloading the browser */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
