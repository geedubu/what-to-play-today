import { defineConfig } from "vite";

export default defineConfig({
  base: "/what-to-play-today/",
  server: {
    host: "127.0.0.1",
    port: 43123,
  },
  preview: {
    host: "127.0.0.1",
    port: 43123,
  },
});
