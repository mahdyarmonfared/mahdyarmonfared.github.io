import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/rubik-glitch/400.css";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/rubik-spray-paint/400.css";
import "@fontsource/permanent-marker/400.css";
import "@fontsource/lalezar/400.css";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/900.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/700.css";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
