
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
    assetsDir: "assets",
    sourcemap: false
  }
});
