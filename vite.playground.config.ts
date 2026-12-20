import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Spielwiese: zeigt alle Komponenten (npm run dev).
export default defineConfig({
  root: "playground",
  plugins: [react()],
  build: { outDir: "../playground-dist", emptyOutDir: true },
});
