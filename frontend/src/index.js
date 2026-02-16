/**
 * APPLICATION ENTRY POINT
 * ========================
 * React mounts our App component into the DOM element with id="root".
 * We wrap the app in StrictMode to help catch potential issues during development.
 */
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
