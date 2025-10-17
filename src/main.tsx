import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// For mockup: No Google OAuth needed, using mock auth in App.tsx
createRoot(document.getElementById("root")!).render(
  <App />
);