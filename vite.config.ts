import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import sitemap from 'vite-plugin-sitemap';
import { countries } from "./src/data/countries";
import { blogPosts } from "./src/data/blogPosts";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' && componentTagger(),
    sitemap({
      hostname: 'https://hrsolutions.com.np',
      dynamicRoutes: [
        '/',
        '/employers',
        '/countries',
        ...countries.map((c) => `/countries/${c.slug}`),
        '/blog',
        ...blogPosts.map((p) => `/blog/${p.slug}`),
        '/about',
        '/contact',
        '/careers',
      ],
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
