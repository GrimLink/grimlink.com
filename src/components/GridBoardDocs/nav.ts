import { type CollectionEntry, getCollection } from "astro:content";
import { gridBoardDocsOrder } from "@/loaders/grid-board-docs";

type GridBoardDoc = CollectionEntry<"gridBoardDocs">;

/**
 * Get the url of a doc on this site.
 * @param {GridBoardDoc} doc
 * @returns {string}
 */
export const docHref = (doc: GridBoardDoc): string => `/grid-board/docs/${doc.id}/`;

/**
 * Get the docs in reading order, docs without a set place last and sorted by title.
 * @returns {Promise<GridBoardDoc[]>}
 */
export async function getGridBoardDocs(): Promise<GridBoardDoc[]> {
	const rank = (doc: GridBoardDoc) => {
		const index = gridBoardDocsOrder.indexOf(doc.id);
		return index === -1 ? Infinity : index;
	};

	return (await getCollection("gridBoardDocs")).sort(
		(a, b) => rank(a) - rank(b) || a.data.title.localeCompare(b.data.title),
	);
}
