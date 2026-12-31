import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  define: {
    __APP_CONFIG__: JSON.stringify({
      BASE_URL: "https://api.mockapi.com/",
      MOCK_API_KEY: "",
    }),
  },
});
