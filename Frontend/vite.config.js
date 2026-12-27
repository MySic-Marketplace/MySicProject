import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Прокси для запросов к бэкенду: в браузере нет CORS-проблем в dev-режиме
    proxy: {
      "/api": {
        target: "https://localhost:7268",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
