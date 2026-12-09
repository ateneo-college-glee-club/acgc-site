// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
	integrations: [icon()],
	redirects: {
		'/about': '/book-us',
	},
	vite: {
    plugins: [tailwindcss()],
  },
});
