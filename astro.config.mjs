import { defineConfig, fontProviders } from "astro/config";
import fylgja from "@fylgja/astro";
import { animationTimelineFix } from "./lightningcss-fixes";

export default defineConfig({
	site: "https://grimlink.com",
	integrations: [
		fylgja({
			mdx: false,
			autoInclude: [
				"@fylgja/tokens/css/sizes.css",
				"@fylgja/tokens/css/fonts.css",
				"@fylgja/tokens/css/shadows.css",
				"@fylgja/tokens/css/easing.css",
				"@fylgja/base",
				"@fylgja/card",
				"@fylgja/badge",
				"@fylgja/form-extend",
				"@fylgja/input-group",
				"@fylgja/callout",
				"@fylgja/utilities",
			],
		}),
	],
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: "Nunito",
			cssVariable: "--family-heading",
			weights: [700],
			styles: ["normal"],
			subsets: ["latin", "latin-ext"],
			fallbacks: ["sans-serif"],
		},
	],
	redirects: {
		"/feed.xml": "/rss.xml",
		"/*": "/",
	},
	image: {
		service: { entrypoint: "./src/image-service.mjs" },
		remotePatterns: [{ protocol: "https" }],
	},
	vite: {
		css: {
			postcss: { plugins: [animationTimelineFix] },
		},
	},
	devToolbar: {
		enabled: false,
	},
});
