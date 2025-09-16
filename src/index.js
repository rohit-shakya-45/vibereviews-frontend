import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";   // ✅ यह default export import कर रहा है
import reportWebVitals from "./reportWebVitals";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />   {/* ✅ अब यह सही से काम करेगा */}
  </React.StrictMode>
);

reportWebVitals();
