import "@grimlink/grid-board";
import { CARD_TYPES, DEFAULT_CARDS, GRID_LABELS, TEXT } from "./content.js";

/**
 * @typedef {import("./content.js").Card} Card
 * @typedef {typeof TEXT.en} Text
 * @typedef {import("@grimlink/grid-board").GridBoard} GridBoard
 * @typedef {ReturnType<GridBoard["serialize"]>} Layout
 */

/**
 * @typedef {object} Step
 * @property {Layout} layout The layout before the change.
 * @property {HTMLElement} [removed] An item the change removed, put back on undo.
 * @property {HTMLElement} [added] An item the change added, taken out on undo.
 */

/**
 * Reads JSON from localStorage, which may be unavailable or hold stale data.
 * @param {string} key
 * @returns {unknown}
 */
function readStorage(key) {
	try {
		return JSON.parse(localStorage.getItem(key) ?? "null");
	} catch {
		return null;
	}
}

/**
 * @param {string} key
 * @param {unknown} value
 * @returns {void}
 */
function writeStorage(key, value) {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {
		// Private mode or blocked storage, the demo still works without saving.
	}
}

/**
 * Focuses the first element matching a selector, if any.
 * @param {ParentNode} root
 * @param {string} selector
 * @returns {void}
 */
function focusFirst(root, selector) {
	const el = root.querySelector(selector);

	if (el instanceof HTMLElement) {
		el.focus();
	}
}

/**
 * Wires up the demo dashboard: edit, save, cancel, undo, add, remove,
 * persistence and the language switch. Each demo only provides the card markup.
 * @param {object} options
 * @param {string} options.storageKey
 * @param {(card: Card, text: Text) => HTMLElement} options.renderCard
 * @param {(message: string) => HTMLElement} options.renderToast
 * @returns {void}
 */
export function mountDashboard({
	storageKey,
	renderCard,
	renderToast,
}) {
	/** @type {GridBoard|null} */
	const grid = document.querySelector("grid-board");

	if (!grid) {
		return;
	}

	const board = grid;
	/** @type {HTMLElement|null} */
	const toasts = document.querySelector("[data-toast-region]");
	/** @type {HTMLSelectElement|null} */
	const langSelect = document.querySelector("[data-lang]");
	/** @type {NodeListOf<HTMLElement>} */
	const viewOnly = document.querySelectorAll("[data-view-only]");
	/** @type {NodeListOf<HTMLElement>} */
	const editOnly = document.querySelectorAll("[data-edit-only]");
	/** @type {HTMLButtonElement|null} */
	const undoButton = document.querySelector('[data-action="undo"]');
	/** @type {HTMLButtonElement|null} */
	const resetButton = document.querySelector('[data-action="reset"]');
	const saved = readStorage(`${storageKey}:lang`);
	/** @type {"en"|"nl"} */
	let lang = saved === "nl" ? "nl" : "en";
	/** @type {Card[]|null} */
	let snapshot = null;
	/** @type {Step[]} */
	const history = [];
	/** @type {Layout} */
	let last = [];
	let paused = false;

	/**
	 * Returns the cards with their current layout, in reading order.
	 * @returns {Card[]}
	 */
	function collect() {
		return board.serialize().map((node) => {
			const el = board.querySelector(
				`[data-grid-item="${CSS.escape(node.id)}"]`,
			);

			return { ...node, type: el?.getAttribute("data-card-type") ?? "" };
		});
	}

	/**
	 * Builds the element for a card, with its grid attributes.
	 * @param {Card} card
	 * @returns {HTMLElement}
	 */
	function build(card) {
		const type = CARD_TYPES[card.type];
		const el = renderCard(card, TEXT[lang]);
		/** @type {Record<string, number|undefined>} */
		const attrs = {
			"data-x": card.x,
			"data-y": card.y,
			"data-w": card.w ?? type.w,
			"data-h": card.h ?? type.h,
			"data-min-w": type.minW,
			"data-min-h": type.minH,
		};

		el.setAttribute("data-grid-item", card.id);
		el.setAttribute("data-card-type", card.type);
		Object.entries(attrs).forEach(([name, value]) => {
			if (value !== undefined) {
				el.setAttribute(name, String(value));
			}
		});

		return el;
	}

	/**
	 * @param {Card[]} cards
	 * @returns {void}
	 */
	function render(cards) {
		// The grid adopts the new children in a mutation observer, so the changes it reports come in after this call
		paused = true;
		board.replaceChildren(
			...cards.filter((card) => CARD_TYPES[card.type]).map(build),
		);
		setTimeout(() => {
			paused = false;
			clearHistory();
		});
	}

	/**
	 * Forgets every undo step and takes the current layout as the starting point.
	 * @returns {void}
	 */
	function clearHistory() {
		history.length = 0;
		last = board.serialize();
		updateEditRows();
	}

	/**
	 * Records the layout before a change as an undo step.
	 * @param {Omit<Step, "layout">} [step]
	 * @returns {void}
	 */
	function record(step = {}) {
		const layout = board.serialize();

		if (
			step.removed ||
			step.added ||
			JSON.stringify(layout) !== JSON.stringify(last)
		) {
			history.push({ ...step, layout: last });
			last = layout;
		}

		updateEditRows();
	}

	/**
	 * Runs a layout change that is recorded by hand, so `grid:change` does not record it too.
	 * @param {() => void} change
	 * @returns {void}
	 */
	function quietly(change) {
		paused = true;
		change();
		paused = false;
	}

	function undo() {
		const step = history.pop();

		if (!step) {
			return;
		}

		quietly(() => {
			if (step.removed) {
				board.addItem(step.removed);
			}

			if (step.added) {
				board.removeItem(step.added);
			}

			board.load(step.layout);
		});
		last = board.serialize();
		updateEditRows();
	}

	/**
	 * Keeps an empty row below the items while editing, so there is always room to drop one there.
	 * @returns {void}
	 */
	function updateEditRows() {
		if (undoButton) {
			undoButton.disabled = !history.length;
		}

		if (board.editing) {
			board.setAttribute("min-row", String(board.engine.getRows() + 1));
		} else {
			board.removeAttribute("min-row");
		}
	}

	/**
	 * Applies the language to the page text and the grid labels.
	 * @returns {void}
	 */
	function applyText() {
		/** @type {Record<string, unknown>} */
		const text = TEXT[lang];

		board.closest(".grid-board-demo")?.setAttribute("lang", lang);
		document.querySelectorAll("[data-text]").forEach((el) => {
			const value = text[el.getAttribute("data-text") ?? ""];

			if (typeof value === "string") {
				el.textContent = value;
			}
		});
		document.querySelectorAll("[data-label]").forEach((el) => {
			const value = text[el.getAttribute("data-label") ?? ""];

			if (typeof value === "string") {
				el.setAttribute("aria-label", value);
			}
		});
		board.labels = { ...GRID_LABELS.en, ...GRID_LABELS[lang] };
	}

	/**
	 * @param {boolean} editing
	 * @returns {void}
	 */
	function setEditing(editing) {
		board.editing = editing;
		for (const el of viewOnly) el.hidden = editing;
		for (const el of editOnly) el.hidden = !editing;
		clearHistory();
	}

	function startEditing() {
		snapshot = collect();
		setEditing(true);
		focusFirst(board, "[data-grid-item]");
	}

	/**
	 * Shows a short message. The region is a polite live region, so it is announced too.
	 * @param {string} message
	 * @returns {void}
	 */
	function notify(message) {
		const toast = renderToast(message);

		toasts?.append(toast);
		setTimeout(() => toast.remove(), 4000);
	}

	function save() {
		writeStorage(storageKey, collect());
		snapshot = null;
		setEditing(false);
		updateReset();
		notify(TEXT[lang].saved);
	}

	function reset() {
		writeStorage(storageKey, null);
		render(DEFAULT_CARDS);
		updateReset();
		notify(TEXT[lang].resetDone);
	}

	/**
	 * Only a saved layout can be reset, the default one already is.
	 * @returns {void}
	 */
	function updateReset() {
		if (resetButton) {
			resetButton.disabled = !Array.isArray(readStorage(storageKey));
		}
	}

	function cancel() {
		setEditing(false);

		if (snapshot) {
			render(snapshot);
			snapshot = null;
		}
	}

	// Turning a phone can end edit mode, keep the work rather than lose it
	board.addEventListener("grid:stackchange", (event) => {
		if (/** @type {CustomEvent} */ (event).detail.endedEditing) {
			writeStorage(storageKey, collect());
			snapshot = null;
			setEditing(false);
			updateReset();
			notify(TEXT[lang].editEnded);
		}
	});

	// A pointer drag reports every step, record only the drop that ends it
	board.addEventListener("grid:change", () => {
		if (board.editing && !paused && !board.hasAttribute("data-grid-busy")) {
			record();
		}
	});

	const stored = readStorage(storageKey);

	render(Array.isArray(stored) ? stored : DEFAULT_CARDS);
	applyText();
	setEditing(false);
	updateReset();

	if (langSelect) {
		langSelect.value = lang;
		langSelect.addEventListener("change", () => {
			lang = langSelect.value === "nl" ? "nl" : "en";
			writeStorage(`${storageKey}:lang`, lang);
			render(collect());
			applyText();
		});
	}

	document.addEventListener("click", (event) => {
		if (!(event.target instanceof Element)) {
			return;
		}

		const action = event.target.closest("[data-action]");
		const remove = event.target.closest("[data-remove]");

		if (remove) {
			const item = remove.closest("[data-grid-item]");

			if (item instanceof HTMLElement) {
				quietly(() => board.removeItem(item));
				record({ removed: item });
				focusFirst(document, '[data-action="add"]');
			}

			return;
		}

		switch (action?.getAttribute("data-action")) {
			case "edit":
				startEditing();
				break;
			case "save":
				save();
				break;
			case "cancel":
				cancel();
				break;
			case "reset":
				reset();
				break;
			case "undo":
				undo();
				break;
			case "compact":
				quietly(() => board.compact());
				record();
				break;
			case "add": {
				const type = action?.getAttribute("data-card-type") ?? "checklist";
				const el = build({
					id: `${type}-${Date.now().toString(36)}`,
					type,
				});

				// Closing the panel first, as it hands focus back to its opener
				action?.closest("dialog")?.close();
				quietly(() => board.addItem(el));
				record({ added: el });
				el.focus();
				break;
			}
		}
	});

	// A host page shortcut, as many admin screens have. The grid leaves Enter and
	// Escape to the page, it only takes Escape to cancel a pointer drag.
	window.addEventListener("keydown", (event) => {
		if (
			!board.editing ||
			(event.target instanceof Element && event.target.closest("dialog"))
		) {
			return;
		}

		if (event.key === "Escape") {
			cancel();
		} else if (
			event.key === "Enter" &&
			!(
				event.target instanceof Element &&
				event.target.closest("button, a, input, select, textarea")
			)
		) {
			save();
		}
	});
}
