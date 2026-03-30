import { defineConfig } from "vite";

export default defineConfig({
  build: {
    // Three.js pushes this app slightly past Vite's default warning threshold.
    chunkSizeWarningLimit: 700
  }
});
