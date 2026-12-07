import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Repo name is "Portfolio", so GitHub Pages serves the site under /Portfolio/
export default defineConfig({ base: "/Portfolio/", plugins: [react()] });
