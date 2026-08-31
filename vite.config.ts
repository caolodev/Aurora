import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    optimizeDeps: {
      include: ["react-simple-maps", "d3-geo", "topojson-client", "prop-types"],
    },
    ssr: {
      noExternal: ["react-simple-maps"],
    },
  };
});
