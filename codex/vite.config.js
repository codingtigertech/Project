import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "url";
import { resolve, dirname } from "path";

// file://C:/Users/Aditya/Desktop/Project/codex/vite.config.js;
// C:\Users\Aditya\Desktop\Project\codex\vite.config.js;
// C:\Users\Aditya\Desktop\Project\codex;

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(root, "src"),
    },
  },
});
