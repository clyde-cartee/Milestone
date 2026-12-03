// main.jsx: the starting point. It wraps the app in the router and the game state.
// Pattern from: Lecture 18 (BrowserRouter) and Sharing State (Provider in main.jsx)
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { GameProvider } from "./GameContext.jsx";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <GameProvider>
        <App />
      </GameProvider>
    </BrowserRouter>
  </StrictMode>,
);
