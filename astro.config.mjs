import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { satteri } from "@astrojs/markdown-satteri";
import { wrapTables, githubAlerts, externalLinks, imageAttributes } from "./markdown-plugins";
import { animationTimelineFix } from "./lightningcss-fixes";

export default defineConfig({
	site: "https://grimlink.com",
	integrations: [sitemap()],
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
	markdown: {
		shikiConfig: {
			defaultColor: false,
			themes: {
				light: "github-light-default",
				dark: "github-dark-default",
			},
		},
		processor: satteri({
			mdastPlugins: [githubAlerts, wrapTables, imageAttributes],
			hastPlugins: [externalLinks],
		}),
	},
	image: {
		service: { entrypoint: "./src/image-service.mjs" },
		remotePatterns: [{ protocol: "https" }],
	},
	vite: {
		css: {
			postcss: { plugins: [animationTimelineFix] },
		},
		customLogger: {
			...globalThis.VITE_LOGGER,
			warn(msg) {
				if (msg.includes("target-current")) return;
				console.warn(msg);
			},
		},
	},
	devToolbar: {
		enabled: false,
	},
});
