import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "/WDD330-Cosmic-Explorer-Project/",
  root: "src",

  build: {
    outDir: "../dist",
    emptyOutDir: true,

    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "src/index.html"),
        explore: resolve(import.meta.dirname, "src/explore.html"),
        binnacle: resolve(import.meta.dirname, "src/binnacle.html"),
      }
    }
  }
});


