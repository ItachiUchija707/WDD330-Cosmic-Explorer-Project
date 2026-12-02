import { defineConfig } from "vite";

export default defineConfig({
  base: "/WDD330-Cosmic-Explorer-Project/",
  root: "src",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
});

