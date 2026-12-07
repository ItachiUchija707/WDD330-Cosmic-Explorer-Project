import { defineConfig } from "vite";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: "/WDD330-Cosmic-Explorer-Project/",
  root: resolve(__dirname, "src"),

  build: {
    outDir: resolve(__dirname, "dist"),
    emptyOutDir: true,

    rollupOptions: {
      input: {
        main: resolve(__dirname, "src/index.html"),
        explore: resolve(__dirname, "src/explore.html"),
        binnacle: resolve(__dirname, "src/binnacle.html"),
      },
    },
  },
});


