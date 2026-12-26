import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  // Relative paths work on github.io/ziaurrahman/ as well as on a custom domain
  base: "./",
  plugins: [tailwindcss(), svelte()],
});
