import "@grimlink/grid-board";
import { CARD_TYPES, DEFAULT_CARDS, GRID_LABELS, TEXT } from "./content.js";

/**
 * @typedef {import("./content.js").Card} Card
 * @typedef {typeof TEXT.en} Text
 * @typedef {import("@grimlink/grid-board").GridBoard} GridBoard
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
 * Wires up the demo dashboard: edit, save, cancel, add, remove, reset,
 * persistence and the language switch. Each demo only provides the card markup.
 * @param {object} options
 * @param {string} options.storageKey
 * @param {(card: Card, text: Text) => HTMLElement} options.renderCard
 * @param {(message: string) => HTMLElement} options.renderToast
 * @param {string} options.menuItemClass Classes for the buttons in the add card menu.
 * @returns {void}
 */
export function mountDashboard({
	storageKey,
	renderCard,
	renderToast,
	menuItemClass,
}) {
	/** @type {GridBoard|null} */
	const grid = document.querySelector("grid-board");

	if (!grid) {
		return;
	}

	const board = grid;
	/** @type {HTMLElement|null} */
	const toasts = document.querySelector("[data-toast-region]");
	/** @type {HTMLElement|null} */
	const menu = document.querySelector("[data-add-menu]");

	Object.keys(CARD_TYPES).forEach((type) => {
		const item = document.createElement("li");
		const button = document.createElement("button");

		button.type = "button";
		button.className = menuItemClass;
		button.setAttribute("data-action", "add");
		button.setAttribute("data-card-type", type);
		button.setAttribute("data-text", type);

		if (menu) {
			button.setAttribute("popovertarget", menu.id);
			button.setAttribute("popovertargetaction", "hide");
		}

		item.append(button);
		menu?.append(item);
	});
	/** @type {HTMLSelectElement|null} */
	const langSelect = document.querySelector("[data-lang]");
	/** @type {NodeListOf<HTMLElement>} */
	const viewOnly = document.querySelectorAll("[data-view-only]");
	/** @type {NodeListOf<HTMLElement>} */
	const editOnly = document.querySelectorAll("[data-edit-only]");
	const saved = readStorage(`${storageKey}:lang`);
	/** @type {"en"|"nl"} */
	let lang = saved === "nl" ? "nl" : "en";
	/** @type {Card[]|null} */
	let snapshot = null;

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
		el.querySelectorAll("[data-remove]").forEach((button) => {
			if (button instanceof HTMLElement) {
				button.hidden = !board.editing;
			}
		});

		return el;
	}

	/**
	 * @param {Card[]} cards
	 * @returns {void}
	 */
	function render(cards) {
		board.replaceChildren(
			...cards.filter((card) => CARD_TYPES[card.type]).map(build),
		);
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
		for (const el of board.querySelectorAll("[data-remove]")) {
			if (el instanceof HTMLElement) el.hidden = !editing;
		}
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
		notify(TEXT[lang].saved);
	}

	function cancel() {
		setEditing(false);

		if (snapshot) {
			render(snapshot);
			snapshot = null;
		}
	}

	const stored = readStorage(storageKey);

	render(Array.isArray(stored) ? stored : DEFAULT_CARDS);
	applyText();
	setEditing(false);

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
				board.removeItem(item);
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
			case "compact":
				board.compact();
				break;
			case "reset":
				writeStorage(storageKey, null);
				render(DEFAULT_CARDS);
				break;
			case "add": {
				const type = action?.getAttribute("data-card-type") ?? "notes";
				const el = build({
					id: `${type}-${Date.now().toString(36)}`,
					type,
				});

				board.addItem(el);
				el.focus();
				break;
			}
		}
	});

	// A host page shortcut, as many admin screens have. The grid stops every key
	// it handles, so picking up with Enter or cancelling with Escape never lands here.
	window.addEventListener("keydown", (event) => {
		if (!board.editing) {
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
