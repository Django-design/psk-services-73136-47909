import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import sitemap from 'vite-plugin-sitemap'; // 1. Import the sitemap plugin

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' && componentTagger(),
    // 2. Add the Sitemap configuration
    sitemap({
      hostname: 'https://hrsolutions.com.np',
      dynamicRoutes: [
        '/',
        '/about',
        '/services',
        '/careers',
        '/blog',
        '/contact',
        '/bulgaria-recruitment-2026'
      ],
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
