import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages sirve la app en https://nataliasuntor.github.io/Letrilandia-App/
  base: "/Letrilandia-App/",
  plugins: [react(), tailwindcss()],
});
