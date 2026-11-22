import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// pondtalk.jsx stays the single source of truth; main.jsx just mounts it.
// `target: es2018` makes esbuild down-level `?.` / `??` so older Android
// WebViews (BlueStacks Pie/Nougat images) don't show a blank screen.
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: { target: "es2018", outDir: "dist" },
});
