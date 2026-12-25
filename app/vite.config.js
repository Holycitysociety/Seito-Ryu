
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  root: fileURLToPath(new URL("./", import.meta.url)),

  base: "/app/",

  plugins: [react()],

  build: {
    outDir: fileURLToPath(
      new URL("../dist/app/", import.meta.url)
    ),

    emptyOutDir: true,

    rollupOptions: {
      input: {
        main: fileURLToPath(
          new URL("./index.html", import.meta.url)
        ),

        budokai2: fileURLToPath(
          new URL("./budokai2.html", import.meta.url)
        )
      }
    },

    assetsDir: "assets",
    sourcemap: false
  }
});
