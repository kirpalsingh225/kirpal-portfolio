// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: 'https://kirpal-singh-portfolio.kir225.chatgpt.site',
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
