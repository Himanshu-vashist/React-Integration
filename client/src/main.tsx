import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.js"; // 👈 use .tsx instead of .js

// add a non-null assertion (!) so TS knows it's not null
const rootElement = document.getElementById("root")!;

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
