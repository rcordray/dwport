// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://robert-cordray.com',
	integrations: [mdx(), sitemap()],
	redirects: {
		'/ruminations': '/pocket-lint',
	},
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Lora',
			cssVariable: '--font-display',
			fallbacks: ['serif'],
			weights: [400, 600, 700],
			styles: ['normal', 'italic'],
		},
		{
			provider: fontProviders.google(),
			name: 'Nunito Sans',
			cssVariable: '--font-body',
			fallbacks: ['sans-serif'],
			weights: [400, 700],
		},
	],
});
