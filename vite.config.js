import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { copyFileSync } from "fs";
import { join } from "path";

// Plugin to create 404.html for GitHub Pages
const create404Page = () => {
  return {
    name: "create-404-page",
    closeBundle() {
      const distPath = join(process.cwd(), "dist");
      const indexPath = join(distPath, "index.html");
      const notFoundPath = join(distPath, "404.html");
      
      try {
        // Copy index.html to 404.html
        copyFileSync(indexPath, notFoundPath);
        console.log("✓ Created 404.html for GitHub Pages");
      } catch (error) {
        console.error("Error creating 404.html:", error);
      }
    },
  };
};

// Determine base path based on environment
// Can be overridden with VITE_BASE_PATH environment variable
// Vercel automatically sets VERCEL=1 during builds
// Default: /React-App/ for GitHub Pages, / for Vercel, but force "/" in dev
const isDev = process.env.NODE_ENV === "development";
const base =
  process.env.VITE_BASE_PATH ||
  (isDev ? "/" : process.env.VERCEL === "1" ? "/" : "/React-App/");

// https://vite.dev/config/
export default defineConfig({
  base: base,
  plugins: [react(), tailwindcss(), create404Page()],
});
