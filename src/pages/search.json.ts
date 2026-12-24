import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import type { SearchRecord } from "@fylgja/astro/components/Search.astro";
import games from "./games/data.json";
import projects from "./projects/data.json";
import speaking from "./speaking/data.json";
import tools from "./tools/data.json";
import vinyl from "./vinyl/data.json";

const entities: Record<string, string> = {
	"&lt;": "<",
	"&gt;": ">",
	"&quot;": '"',
	"&#39;": "'",
	"&#x27;": "'",
	"&nbsp;": " ",
	"&amp;": "&",
};

/**
 * Turns the HTML of an entry into the text to search in.
 * @param html
 * @returns The text on a single line.
 */
function toText(html = ""): string {
	return html
		.replace(/<\/?(?:a|abbr|b|code|del|em|i|kbd|mark|s|small|span|strong|sub|sup)(?:\s[^>]*)?>/gi, "")
		.replace(/<[^>]+>/g, " ")
		.replace(/&(?:lt|gt|quot|#39|#x27|nbsp|amp);/gi, (entity) => entities[entity.toLowerCase()])
		.replace(/\s+/g, " ")
		.trim();
}

/**
 * Collects the names and descriptions in the data of a page.
 * @param data
 * @returns The text to search in.
 */
function listText(data: unknown): string {
	if (Array.isArray(data)) return data.map(listText).filter(Boolean).join(" · ");
	if (typeof data !== "object" || data === null) return "";

	const { title, name, artist, description, ...rest } = data as Record<string, unknown>;
	const own = [title ?? name, artist, description].filter(Boolean).join(", ");
	return [own, listText(Object.values(rest))].filter(Boolean).join(" · ");
}

const pages: SearchRecord[] = [
	{ u: "/blog/", t: "My Feed", c: "All my blog and social posts.", k: ["blog", "posts"] },
	{ u: "/speaking/", t: "Speaking", c: listText(speaking), k: ["talks", "events"] },
	{ u: "/projects/", t: "Projects", c: listText(projects) },
	{ u: "/games/", t: "Games", c: listText(games) },
	{
		u: "/vinyl/",
		t: "My Vinyl Collection",
		c: listText(vinyl.records.filter((record) => !("draft" in record && record.draft))),
		k: ["records", "soundtracks"],
	},
	{ u: "/tools/", t: "Tools", c: listText(tools), k: ["uses", "setup"] },
	{
		u: "/about/",
		t: "About Me",
		c: "Sean van Zuidam, Frontend Developer and creator of Fylgja CSS.",
	},
	{ u: "/resume/", t: "Resume", c: "Professional resume of Sean van Zuidam.", k: ["cv"] },
	{
		u: "/mage/",
		t: "Mage",
		c: "Shortcuts and helpers on top of bin/magento for Magento 2 and Mage-OS.",
		k: ["magento"],
	},
	{ u: "/mage/docs/", t: "Mage docs", c: "Every command, option and setting of Mage." },
	{
		u: "/grid-board/",
		t: "Grid Board",
		c: "Custom element for draggable and resizable dashboard grids.",
	},
	{
		u: "/grid-board/docs/",
		t: "Grid Board docs",
		c: "Attributes, methods, events, labels and styling.",
	},
	{
		u: "/playground/",
		t: "Playground",
		c: "Interactive references for the things I keep looking up.",
	},
	{
		u: "/playground/css-nth/",
		t: "CSS nth selectors",
		c: "Playground for :nth-child, :nth-of-type and the sibling combinators.",
	},
	{
		u: "/playground/clip-path/",
		t: "CSS clip-path",
		c: "Playground with draggable polygon points and every shape function.",
	},
	{
		u: "/playground/corner-shape/",
		t: "CSS corner-shape",
		c: "Playground from squircles to notches, and the superellipse behind them.",
	},
	{
		u: "/playground/gradients/",
		t: "CSS gradients",
		c: "Playground for linear, radial and conic gradients, color stops and color spaces.",
	},
	{
		u: "/playground/unicode/",
		t: "Special characters",
		c: "Unicode characters to copy as HTML, CSS or JS.",
		k: ["unicode", "symbols"],
	},
	{
		u: "/playground/ascii/",
		t: "ASCII table",
		c: "All 128 ASCII characters in decimal, hex, octal, binary and HTML.",
	},
];

export const GET: APIRoute = async () => {
	const [posts, mageDocs, gridBoardDocs] = await Promise.all([
		getCollection("blog"),
		getCollection("mageDocs"),
		getCollection("gridBoardDocs"),
	]);

	const records: SearchRecord[] = [
		...pages.map((page) => ({ s: "Page", ...page })),
		...mageDocs.map(({ id, data, rendered }) => ({
			u: `/mage/docs/${id}/`,
			t: data.title,
			c: toText(rendered?.html) || data.description,
			s: "Mage docs",
		})),
		...gridBoardDocs.map(({ id, data, rendered }) => ({
			u: `/grid-board/docs/${id}/`,
			t: data.title,
			c: toText(rendered?.html) || data.description,
			s: "Grid Board docs",
		})),
		...posts
			.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
			.map(({ id, data, rendered }) => {
				const text = toText(rendered?.html);
				return {
					u: `/blog/${id}/`,
					t: data.title,
					c: text.includes(data.description) ? text : `${data.description} ${text}`.trim(),
					s: `Blog ${data.pubDate.getFullYear()}`,
					g: data.tags,
				};
			}),
	];

	return new Response(JSON.stringify(records), {
		headers: { "Content-Type": "application/json; charset=utf-8" },
	});
};
