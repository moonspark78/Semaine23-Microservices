import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Branche React sur <div id="root"> dans index.html
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);