export const siteTitle = "GrimLink";
export const siteDescription =
	"Hi, I am Sean van Zuidam also known on the web as GrimLink. I am a Frontend Developer from Zwollywood.";
export const themeColor = "#111624";

type seasonOptions = "christmas" | "halloween" | undefined;
export const season: seasonOptions = "christmas";

export const author = "Sean van Zuidam";
export const authorAbout =
	"Frontend Developer, CSS maniac, Gamer and also the creator of Fylgja CSS";
export const authorTitle = "CSS Wizard";

export const isProd = import.meta.env.PROD;
export const today = new Date();

export const socials = {
	github: "https://github.com/GrimLink",
	bluesky: "https://bsky.app/profile/grimlink.com",
	mastodon: "https://mastodon.social/@GrimLink",
	linkedin: "https://www.linkedin.com/in/seanvanzuidam",
	instagram: "https://www.instagram.com/seangrimlink",
	youtube: "https://www.youtube.com/@SeanGrimLink",
};

export const sourceBaseUrls = {
	bluesky: "https://bsky.app/profile/grimlink.com/post/",
	mastodon: "https://mastodon.social/@GrimLink/",
	devto: "https://dev.to/grimlink/",
	linkedin: "https://www.linkedin.com/posts/",
	instagram: "https://www.instagram.com/p/",
};

/**
 * Builds the full URL of a post where a blog post is discussed, from its platform key and post id.
 * @param key Platform key, such as bluesky or linkedin
 * @param value Post id, or a full URL for platforms without a base URL
 * @returns The URL of the discussion
 */
export const discussionUrl = (key: string, value: string) =>
	(sourceBaseUrls[key as keyof typeof sourceBaseUrls] ?? "") + value;

export const myLists = {
	"Games (Backloggd)": "https://backloggd.com/u/Grimlink/",
	"Anime (MyAnimelist)": "https://myanimelist.net/profile/GrimLink/",
	Vinyls: "/vinyl/",
};

export const projects = [
	{
		title: "Fylgja CSS",
		description: "A modular and lightweight CSS library.",
		url: "https://fylgja.dev/",
	},
	{
		title: "Mage (Magento 2 CLI Tool)",
		description: "Shortcuts and tools to simplify Magento CLI commands.",
		url: "/mage/",
	},
	{
		title: "Grid Board",
		description: "An accessible dashboard grid custom element with drag, resize and keyboard support.",
		url: "/grid-board/",
	},
	{
		title: "Magento2 Storeinfo",
		description: "Easily access and display Magento store information.",
		url: "https://github.com/Siteation/magento2-storeinfo",
	},
];
