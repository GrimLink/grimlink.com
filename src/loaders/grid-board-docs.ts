import type { Loader } from "astro/loaders";

export const gridBoardRepo = "https://github.com/GrimLink/grid-board";
export const gridBoardRef = "main";

/** Reading order of the docs, docs not listed here come last. */
export const gridBoardDocsOrder = ["keyboard-and-pointer", "attributes", "api", "labels", "styling"];

const api = "https://api.github.com/repos/GrimLink/grid-board";
const raw = `https://raw.githubusercontent.com/GrimLink/grid-board/${gridBoardRef}`;

/**
 * Fetch a url, and fail the build with a clear message when it does not respond.
 * @param {string} url
 * @param {RequestInit} [init]
 * @returns {Promise<Response>}
 */
async function get(url: string, init?: RequestInit): Promise<Response> {
	const response = await fetch(url, init);
	if (!response.ok) throw new Error(`grid-board docs: ${url} returned ${response.status}`);
	return response;
}

/**
 * List the markdown files in the docs folder of the grid-board repository.
 * @returns {Promise<string[]>} Repository paths, such as `docs/styling.md`
 */
async function listDocs(): Promise<string[]> {
	const token = process.env.GITHUB_TOKEN;
	const response = await get(`${api}/git/trees/${gridBoardRef}?recursive=1`, {
		headers: token ? { Authorization: `Bearer ${token}` } : {},
	});
	const { tree } = (await response.json()) as { tree: { path: string; type: string }[] };

	return tree
		.filter(({ path, type }) => type === "blob" && path.startsWith("docs/") && path.endsWith(".md"))
		.map(({ path }) => path);
}

/**
 * Turn a link of a doc into its route on this site, or its url on GitHub when it is not a doc.
 * @param {string} href
 * @returns {string}
 */
function resolveLink(href: string): string {
	if (/^([a-z][a-z\d+.-]*:|\/|#)/i.test(href)) return href;

	const [target, hash = ""] = href.split(/(?=#)/);
	const path = new URL(target, "https://x/docs/").pathname.slice(1);

	if (path.startsWith("docs/") && path.endsWith(".md")) {
		return `/grid-board/${path.slice(0, -3)}/${hash}`;
	}
	return `${gridBoardRepo}/blob/${gridBoardRef}/${path}${hash}`;
}

/**
 * Rewrite the inline links of a doc to the routes of this site.
 * @param {string} markdown
 * @returns {string}
 */
function rewriteLinks(markdown: string): string {
	return markdown.replace(/(\]\()([^)\s]+)/g, (_, open, href) => open + resolveLink(href));
}

/**
 * Take the first sentence after the title as plain text, for the description.
 * @param {string} body Markdown without the title
 * @returns {string}
 */
function firstSentence(body: string): string {
	const [paragraph = ""] = body.trimStart().split("\n\n");
	const text = paragraph.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[`*]/g, "");

	return text.split(/(?<=\.)\s/)[0];
}

/**
 * Load the docs of grid-board from its repository, so the repository stays the only source.
 * @returns {Loader}
 */
export function gridBoardDocsLoader(): Loader {
	return {
		name: "grid-board-docs",
		async load({ store, parseData, renderMarkdown, generateDigest, logger }) {
			const paths = await listDocs();
			const docs = await Promise.all(
				paths.map(async (path) => ({ path, markdown: await (await get(`${raw}/${path}`)).text() })),
			);

			store.clear();
			for (const { path, markdown } of docs) {
				const id = path.slice("docs/".length, -".md".length);
				const [, title = id, rest = markdown] = markdown.match(/^#\s+(.+)\n([\s\S]*)$/) ?? [];
				const body = rewriteLinks(rest);
				const data = await parseData({
					id,
					data: { title, description: firstSentence(rest), path },
				});

				store.set({
					id,
					data,
					body,
					rendered: await renderMarkdown(body),
					digest: generateDigest(markdown),
				});
			}

			logger.info(`Loaded ${docs.length} docs from ${gridBoardRepo} (${gridBoardRef})`);
		},
	};
}
