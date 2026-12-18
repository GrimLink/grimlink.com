/**
 * @typedef {"customers"|"checklist"|"actions"|"aov"|"sales"|"bestsellers"|"channels"|"target"|"products"|"activity"|"carts"} CardKind
 */

/**
 * @typedef {object} CardType
 * @property {CardKind} kind
 * @property {number} w
 * @property {number} h
 * @property {number} [minW]
 * @property {number} [minH]
 */

/**
 * @typedef {object} Card
 * @property {string} id
 * @property {string} type Key of `CARD_TYPES`.
 * @property {number} [x]
 * @property {number} [y]
 * @property {number} [w]
 * @property {number} [h]
 */

/** @type {Record<string, CardType>} */
export const CARD_TYPES = {
	customers: { kind: "customers", w: 1, h: 7, minH: 4 },
	checklist: { kind: "checklist", w: 1, h: 7, minH: 4 },
	actions: { kind: "actions", w: 1, h: 4, minH: 4 },
	aov: { kind: "aov", w: 1, h: 4, minH: 4 },
	sales: { kind: "sales", w: 2, h: 5, minH: 4 },
	bestsellers: { kind: "bestsellers", w: 2, h: 4, minH: 3 },
	channels: { kind: "channels", w: 1, h: 5, minH: 4 },
	target: { kind: "target", w: 1, h: 5, minH: 4 },
	products: { kind: "products", w: 2, h: 7, minH: 4 },
	activity: { kind: "activity", w: 1, h: 7, minH: 4 },
	carts: { kind: "carts", w: 1, h: 4, minH: 3 },
};

/** @type {Card[]} */
export const DEFAULT_CARDS = [
	{ id: "customers", type: "customers", x: 0, y: 0 },
	{ id: "checklist", type: "checklist", x: 1, y: 0 },
	{ id: "actions", type: "actions", x: 2, y: 0 },
	{ id: "aov", type: "aov", x: 3, y: 0 },
	{ id: "sales", type: "sales", x: 2, y: 4 },
	{ id: "bestsellers", type: "bestsellers", x: 0, y: 7 },
	{ id: "channels", type: "channels", x: 2, y: 9 },
	{ id: "target", type: "target", x: 3, y: 9 },
	{ id: "products", type: "products", x: 0, y: 11 },
	{ id: "activity", type: "activity", x: 2, y: 14 },
	{ id: "carts", type: "carts", x: 3, y: 14 },
];

/** Numbers are the same in every language, labels come from `TEXT`. */
export const DATA = {
	customers: [
		{ name: "Freya Lund", orders: 6, total: "€ 3,510.00" },
		{ name: "Odin Berg", orders: 6, total: "€ 3,309.25" },
		{ name: "Sif Dahl", orders: 3, total: "€ 642.90" },
	],
	aov: {
		day: { value: "€ 182.40", orders: 4 },
		month: { value: "€ 1,960.00", orders: 21 },
		year: { value: "€ 2,133.00", orders: 112 },
	},
	sales: [4200, 6100, 3900, 7400, 5600, 8800, 6900],
	salesMax: 10000,
	bestsellers: [
		{ name: "Lepo Armchair", sold: 142 },
		{ name: "Fjord Side Table", sold: 96 },
		{ name: "Ask Floor Lamp", sold: 71 },
		{ name: "Runa Throw", sold: 38 },
	],
	bestsellersMax: 160,
	channels: [58, 27, 15],
	target: 72,
	products: [
		{ name: "Lepo Armchair", sku: "chair-lepo-cream", updated: 2 },
		{ name: "Fjord Side Table", sku: "table-fjord-oak", updated: 4 },
		{ name: "Ask Floor Lamp", sku: "lamp-ask-black", updated: 6 },
	],
	activity: ["2026-12-15", "2026-12-14", "2026-12-12"],
};

export const TEXT = {
	en: {
		edit: "Customize dashboard",
		save: "Save",
		cancel: "Cancel",
		undo: "Undo",
		compact: "Close gaps",
		add: "Add widget",
		saved: "Layout saved.",
		remove: "Remove",
		language: "Language",
		hint: "Drag a widget, or focus it and use the arrow keys. On touch, drag from anywhere on the widget. Enter saves and Escape cancels, unless a widget has the key.",
		customers: "New customers",
		checklist: "Checklist",
		actions: "Quick actions",
		aov: "Average order value",
		sales: "Sales this week",
		bestsellers: "Best selling products",
		channels: "Orders by channel",
		target: "Monthly target",
		products: "Recently edited products",
		activity: "Activity",
		carts: "Abandoned carts",
		customer: "Customer",
		orders: "Orders",
		total: "Total",
		viewCustomers: "View all customers",
		checklistItems: ["Review open returns", "Update shipping rates"],
		newTask: "New task",
		addTask: "Add",
		newProduct: "New product",
		newPage: "New CMS page",
		period: "Period",
		periods: { day: "1 day", month: "1 month", year: "1 year" },
		/** @param {number} count */
		ordersCount: (count) => `${count} orders`,
		days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
		day: "Day",
		amount: "Sales in euro",
		sold: "Sold",
		channelNames: ["Web shop", "App", "In store"],
		reached: "reached",
		product: "Product",
		updated: "Updated",
		/** @param {number} days */
		daysAgo: (days) => `${days} days ago`,
		viewProducts: "View all products",
		events: [
			["Order #1042 paid", "Freya Lund paid with iDEAL."],
			["New product added", "The Lepo armchair is now live in the shop."],
			["Price rule updated", "Free shipping now starts at € 50."],
		],
		noCarts: "There is no data available for the selected interval.",
	},
	nl: {
		edit: "Dashboard aanpassen",
		save: "Opslaan",
		cancel: "Annuleren",
		undo: "Ongedaan maken",
		compact: "Gaten sluiten",
		add: "Widget toevoegen",
		saved: "Indeling opgeslagen.",
		remove: "Verwijderen",
		language: "Taal",
		hint: "Sleep een widget, of focus hem en gebruik de pijltjestoetsen. Op een touchscreen sleep je vanaf elke plek op de widget. Enter slaat op en Escape annuleert, behalve als een widget de toets afhandelt.",
		customers: "Nieuwe klanten",
		checklist: "Checklist",
		actions: "Snelle acties",
		aov: "Gemiddelde bestelwaarde",
		sales: "Verkoop deze week",
		bestsellers: "Best verkochte producten",
		channels: "Bestellingen per kanaal",
		target: "Maanddoel",
		products: "Recent bewerkte producten",
		activity: "Activiteit",
		carts: "Verlaten winkelwagens",
		customer: "Klant",
		orders: "Bestellingen",
		total: "Totaal",
		viewCustomers: "Alle klanten bekijken",
		checklistItems: ["Open retouren bekijken", "Verzendtarieven bijwerken"],
		newTask: "Nieuwe taak",
		addTask: "Toevoegen",
		newProduct: "Nieuw product",
		newPage: "Nieuwe CMS pagina",
		period: "Periode",
		periods: { day: "1 dag", month: "1 maand", year: "1 jaar" },
		/** @param {number} count */
		ordersCount: (count) => `${count} bestellingen`,
		days: ["ma", "di", "wo", "do", "vr", "za", "zo"],
		day: "Dag",
		amount: "Verkoop in euro",
		sold: "Verkocht",
		channelNames: ["Webshop", "App", "In de winkel"],
		reached: "behaald",
		product: "Product",
		updated: "Bijgewerkt",
		/** @param {number} days */
		daysAgo: (days) => `${days} dagen geleden`,
		viewProducts: "Alle producten bekijken",
		events: [
			["Bestelling #1042 betaald", "Freya Lund betaalde met iDEAL."],
			["Nieuw product toegevoegd", "De Lepo fauteuil staat nu in de winkel."],
			["Prijsregel aangepast", "Gratis verzending begint nu bij € 50."],
		],
		noCarts: "Er zijn geen gegevens voor de gekozen periode.",
	},
};

/** Grid announcement and control strings per language. English is the library default. */
export const GRID_LABELS = {
	en: {
		item: "Widget",
		roledescription: "movable widget",
	},
	nl: {
		item: "Widget",
		roledescription: "verplaatsbare widget",
		controls: "Verplaats of wijzig formaat van %1",
		moveLeft: "Naar links",
		moveUp: "Omhoog",
		moveDown: "Omlaag",
		moveRight: "Naar rechts",
		wider: "Breder",
		narrower: "Smaller",
		taller: "Hoger",
		shorter: "Lager",
		instructions:
			"Pijltjestoetsen verplaatsen, Shift en pijltjestoetsen wijzigen het formaat. Spatie of Enter pakt op, daarna zet Spatie of Enter neer en annuleert Escape.",
		pickedUp: "%1 opgepakt op rij %2, kolom %3.",
		moved: "%1 verplaatst naar rij %2, kolom %3.",
		resized: "%1 aangepast naar %2 kolommen bij %3 rijen.",
		dropped: "%1 neergezet op rij %2, kolom %3.",
		cancelled:
			"Verplaatsen geannuleerd. %1 staat weer op rij %2, kolom %3.",
	},
};

/**
 * Returns the translated title of a card type.
 * @param {string} type
 * @param {Record<string, unknown>} text
 * @returns {string}
 */
export function cardTitle(type, text) {
	const title = text[type];

	return typeof title === "string" ? title : type;
}

/**
 * Returns the start and end, in percent, of each donut slice.
 * @param {number[]} values
 * @returns {Array<[number, number]>}
 */
export function slices(values) {
	const total = values.reduce((sum, value) => sum + value, 0);
	/** @type {Array<[number, number]>} */
	const result = [];
	let from = 0;

	values.forEach((value) => {
		const to = from + (value / total) * 100;

		result.push([from, to]);
		from = to;
	});

	return result;
}
