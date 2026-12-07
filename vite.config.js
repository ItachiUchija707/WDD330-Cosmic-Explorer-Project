import { defineConfig } from "vite";
import { resolve, dirname } from "node:path"

export default defineConfig({
  base: "/WDD330-Cosmic-Explorer-Project/",
  root: "src",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "src/index.html"),
        explore: resolve(__dirname, "src/explore.html"),
        binnacle: resolve(__dirname, "src/binnacle.html"),
      }
    }
  },
});

