import { CARD_TYPES, cardTitle, DATA, slices } from "./content.js";
import { mountDashboard } from "./dashboard.js";

/**
 * Returns an inline Lucide icon.
 * @param {string} paths
 * @param {number} [size]
 * @returns {string}
 */
function icon(paths, size = 18) {
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

const TRASH_ICON = icon(
	'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
);
const CHECK_ICON = icon(
	'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
	24,
);
/**
 * The single click move and resize buttons, as `data-grid-action`, label key and icon.
 * @type {Array<[string, "moveLeft"|"moveUp"|"moveDown"|"moveRight"|"narrower"|"wider"|"shorter"|"taller", string]>}
 */
const GRID_ACTIONS = [
	["left", "moveLeft", icon('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', 16)],
	["up", "moveUp", icon('<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>', 16)],
	["down", "moveDown", icon('<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>', 16)],
	["right", "moveRight", icon('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', 16)],
	[
		"narrower",
		"narrower",
		icon(
			'<path d="M2 12h6"/><path d="M22 12h-6"/><path d="M12 2v2"/><path d="M12 8v2"/><path d="M12 14v2"/><path d="M12 20v2"/><path d="m19 9-3 3 3 3"/><path d="m5 15 3-3-3-3"/>',
			16,
		),
	],
	[
		"wider",
		"wider",
		icon(
			'<path d="M16 12h6"/><path d="M8 12H2"/><path d="M12 2v2"/><path d="M12 8v2"/><path d="M12 14v2"/><path d="M12 20v2"/><path d="m19 15 3-3-3-3"/><path d="m5 9-3 3 3 3"/>',
			16,
		),
	],
	[
		"shorter",
		"shorter",
		icon(
			'<path d="M12 22v-6"/><path d="M12 8V2"/><path d="M4 12H2"/><path d="M10 12H8"/><path d="M16 12h-2"/><path d="M22 12h-2"/><path d="m15 19-3-3-3 3"/><path d="m15 5-3 3-3-3"/>',
			16,
		),
	],
	[
		"taller",
		"taller",
		icon(
			'<path d="M12 22v-6"/><path d="M12 8V2"/><path d="M4 12H2"/><path d="M10 12H8"/><path d="M16 12h-2"/><path d="M22 12h-2"/><path d="m15 19-3 3-3-3"/><path d="m15 5-3-3-3 3"/>',
			16,
		),
	],
];
const AOV_PERIOD = "year";
const ARROW_ICON = icon('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', 16);
const PACKAGE_ICON = icon(
	'<path d="M16 16h6"/><path d="M19 13v6"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><path d="M3.29 7 12 12l8.71-5"/><path d="M12 22V12"/>',
	24,
);
const PAGE_ICON = icon(
	'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/><path d="M12 18v-6"/>',
	24,
);

/**
 * Returns the average order value of every period, showing the default one.
 * @param {import("./dashboard.js").Text} text
 * @returns {string}
 */
function aovValues(text) {
	return Object.entries(DATA.aov)
		.map(
			([period, { value, orders }]) =>
				`<div data-aov-value="${period}"${period === AOV_PERIOD ? "" : " hidden"}><p class="kpi-value">${value}</p><p class="kpi-detail">${text.ordersCount(orders)}</p></div>`,
		)
		.join("");
}

/**
 * Returns the body markup of a card, built from Fylgja UI components.
 * @param {import("./content.js").Card} card
 * @param {import("./dashboard.js").Text} text
 * @returns {string}
 */
function body(card, text) {
	switch (CARD_TYPES[card.type].kind) {
		case "customers":
			return `<table class="w-full">
				<thead><tr><th scope="col">${text.customer}</th><th scope="col" class="text-end">${text.orders}</th><th scope="col" class="text-end">${text.total}</th></tr></thead>
				<tbody>${DATA.customers
					.map(
						(customer) =>
							`<tr><th scope="row">${customer.name}</th><td class="text-end">${customer.orders}</td><td class="text-end nowrap">${customer.total}</td></tr>`,
					)
					.join("")}</tbody>
			</table>`;
		case "checklist":
			return `<ul role="list" class="checklist" data-checklist>${text.checklistItems
				.map((task) => `<li><label><input type="checkbox"> ${task}</label></li>`)
				.join("")}</ul>
				<form class="checklist-add flex gap-sm" data-checklist-add>
					<label for="${card.id}-task" class="sr-only">${text.newTask}</label>
					<input id="${card.id}-task" name="task" placeholder="${text.newTask}" required>
					<button type="submit">${text.addTask}</button>
				</form>`;
		case "actions":
			return `<ul role="list" class="quick-actions">
				<li><a href="#new-product">${PACKAGE_ICON} ${text.newProduct}</a></li>
				<li><a href="#new-page">${PAGE_ICON} ${text.newPage}</a></li>
			</ul>`;
		case "aov":
			return `<label for="${card.id}-period" class="sr-only">${text.period}</label>
				<select id="${card.id}-period" class="period" data-aov-period>${Object.entries(
					text.periods,
				)
					.map(
						([value, label]) =>
							`<option value="${value}"${value === AOV_PERIOD ? " selected" : ""}>${label}</option>`,
					)
					.join("")}</select>
				${aovValues(text)}`;
		case "sales":
			return `<table class="bar-chart --vertical" style="--max: ${DATA.salesMax}">
				<caption class="sr-only">${text.sales}</caption>
				<thead class="sr-only"><tr><th scope="col">${text.day}</th><th scope="col">${text.amount}</th></tr></thead>
				<tbody class="flex gap text-center" style="--size-y: 9rem">${DATA.sales
					.map(
						(value, index) =>
							`<tr class="flex-col"><th scope="row">${text.days[index]}</th><td class="flex-col gap-sm" style="--value: ${value}">${(value / 1000).toFixed(1)}k</td></tr>`,
					)
					.join("")}</tbody>
			</table>`;
		case "bestsellers":
			return `<table class="bar-chart w-full" style="--max: ${DATA.bestsellersMax}">
				<caption class="sr-only">${text.bestsellers}</caption>
				<thead class="sr-only"><tr class="grid"><th scope="col">${text.product}</th><th scope="col">${text.sold}</th></tr></thead>
				<tbody>${DATA.bestsellers
					.map(
						(product) =>
							`<tr class="grid"><th scope="row">${product.name}</th><td class="flex gap-sm" style="--value: ${product.sold}">${product.sold}</td></tr>`,
					)
					.join("")}</tbody>
			</table>`;
		case "channels":
			return `<figure class="donut-chart"><ul class="relative grid">${slices(
				DATA.channels,
			)
				.map(
					([from, to], index) =>
						`<li style="--from: ${from}; --to: ${to}">${text.channelNames[index]} <data class="font-bold" value="${DATA.channels[index]}">${DATA.channels[index]}%</data></li>`,
				)
				.join("")}</ul></figure>`;
		case "target":
			return `<div class="grid" style="place-items: center">
				<label class="gauge inline-grid align-center gap-sm">
					<span class="sr-only">${text.target}</span>
					<meter min="0" max="100" low="40" high="70" optimum="100" value="${DATA.target}">${DATA.target}%</meter>
					<span class="lead" aria-hidden="true">${DATA.target}%</span>
				</label>
				<p style="margin: 0">${text.reached}</p>
			</div>`;
		case "products":
			return `<table class="w-full">
				<thead><tr><th scope="col">${text.product}</th><th scope="col">${text.updated}</th></tr></thead>
				<tbody>${DATA.products
					.map(
						(product) =>
							`<tr><th scope="row">${product.name}<small class="sku">${product.sku}</small></th><td>${text.daysAgo(product.updated)}</td></tr>`,
					)
					.join("")}</tbody>
			</table>`;
		case "activity":
			return `<ol role="list" class="timeline">${text.events
				.map(
					([title, detail], index) =>
						`<li><hgroup><p><time datetime="${DATA.activity[index]}">${DATA.activity[index]}</time></p><h4 class="lead">${title}</h4></hgroup><p>${detail}</p></li>`,
				)
				.join("")}</ol>`;
		default:
			return `<p class="empty">${text.noCarts}</p>`;
	}
}

/**
 * Returns the footer link of a card, if it has one.
 * @param {string} type
 * @param {import("./dashboard.js").Text} text
 * @returns {string}
 */
function footer(type, text) {
	/** @type {Record<string, string>} */
	const links = {
		customers: text.viewCustomers,
		products: text.viewProducts,
	};

	return links[type]
		? `<footer class="card-footer"><a href="#${type}">${links[type]} ${ARROW_ICON}</a></footer>`
		: "";
}

mountDashboard({
	storageKey: "grid-board-demo",
	renderCard(card, text) {
		const el = document.createElement("article");
		const titleId = `${card.id}-title`;
		const title = cardTitle(card.type, text);

		el.className = "card";
		el.setAttribute("aria-labelledby", titleId);
		el.innerHTML = `
			<header class="card-header"><h3 id="${titleId}">${title}</h3></header>
			<div class="card-content">${body(card, text)}</div>
			${footer(card.type, text)}
			<div class="edit-overlay" data-grid-drag>
				<button type="button" class="remove" aria-label="${text.remove} ${title}" data-remove data-grid-keep>${TRASH_ICON}</button>
				<div class="grid-actions" role="toolbar" aria-label="${text.arrange}" focusgroup="toolbar">${GRID_ACTIONS.map(
					([action, label, svg]) =>
						`<button type="button" data-grid-action="${action}" aria-label="${text[label]}">${svg}</button>`,
				).join("")}</div>
			</div>`;

		return el;
	},
	renderToast(message) {
		const toast = document.createElement("div");

		toast.className = "toast";
		toast.innerHTML = `${CHECK_ICON} ${message}`;

		return toast;
	},
});

document.addEventListener("change", (event) => {
	const select = event.target;

	if (!(select instanceof HTMLSelectElement) || !select.matches("[data-aov-period]")) {
		return;
	}

	select
		.closest(".card")
		?.querySelectorAll("[data-aov-value]")
		.forEach((el) => {
			if (el instanceof HTMLElement) {
				el.hidden = el.dataset.aovValue !== select.value;
			}
		});
});

document.addEventListener("submit", (event) => {
	const form = event.target;

	if (!(form instanceof HTMLFormElement) || !form.matches("[data-checklist-add]")) {
		return;
	}

	event.preventDefault();

	const input = form.elements.namedItem("task");
	const list = form.closest(".card")?.querySelector("[data-checklist]");

	if (input instanceof HTMLInputElement && list && input.value.trim()) {
		const item = document.createElement("li");
		const label = document.createElement("label");
		const checkbox = document.createElement("input");

		checkbox.type = "checkbox";
		label.append(checkbox, ` ${input.value.trim()}`);
		item.append(label);
		list.append(item);
		input.value = "";
	}
});
