/**
 * @typedef {"kpi"|"bars"|"donut"|"gauge"|"table"|"timeline"|"tasks"|"notes"} CardKind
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

/**
 * @typedef {object} Kpi
 * @property {string} value
 * @property {number} delta Change in percent from last month.
 */

/** @type {Record<string, CardType>} */
export const CARD_TYPES = {
	revenue: { kind: "kpi", w: 3, h: 2, minW: 2, minH: 2 },
	orders: { kind: "kpi", w: 3, h: 2, minW: 2, minH: 2 },
	customers: { kind: "kpi", w: 3, h: 2, minW: 2, minH: 2 },
	conversion: { kind: "kpi", w: 3, h: 2, minW: 2, minH: 2 },
	sales: { kind: "bars", w: 6, h: 3, minW: 3, minH: 3 },
	traffic: { kind: "donut", w: 3, h: 3, minW: 3, minH: 3 },
	target: { kind: "gauge", w: 3, h: 3, minW: 2, minH: 3 },
	recent: { kind: "table", w: 8, h: 4, minW: 4, minH: 3 },
	activity: { kind: "timeline", w: 4, h: 5, minW: 3, minH: 3 },
	tasks: { kind: "tasks", w: 4, h: 3, minW: 3, minH: 2 },
	notes: { kind: "notes", w: 4, h: 3, minW: 2, minH: 2 },
};

/** @type {Card[]} */
export const DEFAULT_CARDS = [
	{ id: "revenue", type: "revenue", x: 0, y: 0 },
	{ id: "orders", type: "orders", x: 3, y: 0 },
	{ id: "customers", type: "customers", x: 6, y: 0 },
	{ id: "conversion", type: "conversion", x: 9, y: 0 },
	{ id: "sales", type: "sales", x: 0, y: 2 },
	{ id: "traffic", type: "traffic", x: 6, y: 2 },
	{ id: "target", type: "target", x: 9, y: 2 },
	{ id: "recent", type: "recent", x: 0, y: 5 },
	{ id: "activity", type: "activity", x: 8, y: 5 },
	{ id: "tasks", type: "tasks", x: 0, y: 9 },
	{ id: "notes", type: "notes", x: 4, y: 9 },
];

/** @type {Record<string, Kpi>} */
export const KPI = {
	revenue: { value: "€ 48,250", delta: 12 },
	orders: { value: "1,284", delta: 8 },
	customers: { value: "312", delta: -3 },
	conversion: { value: "3.4%", delta: 0.4 },
};

/** Numbers are the same in every language, labels come from `TEXT`. */
export const DATA = {
	sales: [4200, 6100, 3900, 7400, 5600, 8800, 6900],
	salesMax: 10000,
	traffic: [52, 31, 17],
	target: 72,
	orders: [
		{
			id: "#1042",
			customer: "Freya Lund",
			status: "paid",
			total: "€ 129.00",
		},
		{
			id: "#1041",
			customer: "Odin Berg",
			status: "pending",
			total: "€ 64.50",
		},
		{
			id: "#1040",
			customer: "Sif Dahl",
			status: "paid",
			total: "€ 310.00",
		},
		{
			id: "#1039",
			customer: "Tyr Holm",
			status: "refunded",
			total: "€ 18.95",
		},
	],
	activity: ["2026-12-15", "2026-12-14", "2026-12-12"],
};

export const TEXT = {
	en: {
		navDashboard: "Dashboard",
		navOrders: "Orders",
		navCustomers: "Customers",
		title: "Dashboard",
		edit: "Edit layout",
		save: "Save",
		cancel: "Cancel",
		reset: "Reset",
		compact: "Close gaps",
		add: "Add card",
		saved: "Layout saved.",
		remove: "Remove",
		language: "Language",
		hint: "Drag a card or use the arrow keys on it. Enter saves and Escape cancels, unless a card has the key.",
		revenue: "Revenue",
		orders: "Orders",
		customers: "New customers",
		conversion: "Conversion",
		sales: "Sales this week",
		traffic: "Traffic sources",
		target: "Monthly target",
		recent: "Recent orders",
		activity: "Activity",
		tasks: "Tasks",
		notes: "Notes",
		fromLastMonth: "from last month",
		days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
		day: "Day",
		amount: "Sales in euro",
		sources: ["Search", "Direct", "Social"],
		reached: "reached",
		order: "Order",
		customer: "Customer",
		status: "Status",
		total: "Total",
		statuses: { paid: "Paid", pending: "Pending", refunded: "Refunded" },
		events: [
			["Order #1042 paid", "Freya Lund paid with iDEAL."],
			["New product added", "The winter jacket is now live in the shop."],
			["Price rule updated", "Free shipping now starts at € 50."],
		],
		taskItems: [
			"Review open returns",
			"Update shipping rates",
			"Answer customer questions",
		],
		open: "Open",
		notesText:
			"Card content is inert while editing, so keyboard users only tab through the cards and their remove buttons.",
		notesAction: "Write a note",
	},
	nl: {
		navDashboard: "Dashboard",
		navOrders: "Bestellingen",
		navCustomers: "Klanten",
		title: "Dashboard",
		edit: "Indeling bewerken",
		save: "Opslaan",
		cancel: "Annuleren",
		reset: "Herstellen",
		compact: "Gaten sluiten",
		add: "Kaart toevoegen",
		saved: "Indeling opgeslagen.",
		remove: "Verwijderen",
		language: "Taal",
		hint: "Sleep een kaart of gebruik de pijltjestoetsen erop. Enter slaat op en Escape annuleert, behalve als een kaart de toets afhandelt.",
		revenue: "Omzet",
		orders: "Bestellingen",
		customers: "Nieuwe klanten",
		conversion: "Conversie",
		sales: "Verkoop deze week",
		traffic: "Verkeersbronnen",
		target: "Maanddoel",
		recent: "Recente bestellingen",
		activity: "Activiteit",
		tasks: "Taken",
		notes: "Notities",
		fromLastMonth: "ten opzichte van vorige maand",
		days: ["ma", "di", "wo", "do", "vr", "za", "zo"],
		day: "Dag",
		amount: "Verkoop in euro",
		sources: ["Zoeken", "Direct", "Sociaal"],
		reached: "behaald",
		order: "Bestelling",
		customer: "Klant",
		status: "Status",
		total: "Totaal",
		statuses: {
			paid: "Betaald",
			pending: "In afwachting",
			refunded: "Terugbetaald",
		},
		events: [
			["Bestelling #1042 betaald", "Freya Lund betaalde met iDEAL."],
			["Nieuw product toegevoegd", "De winterjas staat nu in de winkel."],
			["Prijsregel aangepast", "Gratis verzending begint nu bij € 50."],
		],
		taskItems: [
			"Open retouren bekijken",
			"Verzendtarieven bijwerken",
			"Vragen van klanten beantwoorden",
		],
		open: "Openen",
		notesText:
			"Kaartinhoud is inert tijdens het bewerken, zodat toetsenbordgebruikers alleen door de kaarten en hun verwijderknoppen tabben.",
		notesAction: "Notitie schrijven",
	},
};

/** Grid announcement and control strings per language. English is the library default. */
export const GRID_LABELS = {
	en: {},
	nl: {
		item: "Kaart",
		roledescription: "verplaatsbaar item",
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
 * Formats a KPI change as a signed percentage, such as "+12%" or "−3%".
 * @param {number} delta
 * @returns {string}
 */
export function formatDelta(delta) {
	return `${delta < 0 ? "−" : "+"}${Math.abs(delta)}%`;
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

/**
 * Returns the translated label of an order status.
 * @param {string} status
 * @param {{statuses: Record<string, string>}} text
 * @returns {string}
 */
export function statusLabel(status, text) {
	return text.statuses[status] ?? status;
}
