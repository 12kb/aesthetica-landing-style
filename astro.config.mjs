// @ts-check

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import svgr from 'vite-plugin-svgr';

const site = process.env.PUBLIC_SITE_URL || 'https://maori.su';

// https://astro.build/config
export default defineConfig({
	site,
	integrations: [react()],

	vite: {
		plugins: [tailwindcss(), svgr()],
	},
});
