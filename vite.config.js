// vite.config.js: tells Vite to use the React plugin.
// Pattern from: Lecture 12, step 2 (without Tailwind)
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
