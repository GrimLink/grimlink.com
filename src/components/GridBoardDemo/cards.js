import {
	CARD_TYPES,
	cardTitle,
	DATA,
	formatDelta,
	KPI,
	slices,
	statusLabel,
} from "./content.js";
import { mountDashboard } from "./dashboard.js";

const TRASH_ICON =
	'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>';
const CHECK_ICON =
	'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';

/** @type {Record<string, string>} */
const STATUS_HUE = {
	paid: "var(--hue-green)",
	pending: "var(--hue-orange)",
	refunded: "var(--hue-red)",
};

/**
 * Returns a Fylgja badge tinted with a hue.
 * @param {string} label
 * @param {string} hue
 * @returns {string}
 */
function badge(label, hue) {
	return `<span class="badge" style="--hue: ${hue}; --badge-bg: var(--color-8); --badge-color: var(--color-0)">${label}</span>`;
}

/**
 * Returns the body markup of a card, built from Fylgja UI components.
 * @param {string} type
 * @param {import("./dashboard.js").Text} text
 * @returns {string}
 */
function body(type, text) {
	switch (CARD_TYPES[type].kind) {
		case "kpi": {
			const kpi = KPI[type];

			return `<p class="kpi-value">${kpi.value}</p>
				<p class="kpi-delta">${badge(formatDelta(kpi.delta), kpi.delta < 0 ? "var(--hue-red)" : "var(--hue-green)")} ${text.fromLastMonth}</p>`;
		}
		case "bars":
			return `<table class="bar-chart" style="--max: ${DATA.salesMax}">
				<caption class="sr-only">${text.sales}</caption>
				<thead class="sr-only"><tr><th scope="col">${text.day}</th><th scope="col">${text.amount}</th></tr></thead>
				<tbody class="flex gap text-center" style="--size-y: 9rem">${DATA.sales
					.map(
						(value, index) =>
							`<tr class="flex-col"><th scope="row">${text.days[index]}</th><td class="flex-col gap-sm" style="--value: ${value}">${(value / 1000).toFixed(1)}k</td></tr>`,
					)
					.join("")}</tbody>
			</table>`;
		case "donut":
			return `<figure class="donut-chart"><ul class="relative grid">${slices(
				DATA.traffic,
			)
				.map(
					([from, to], index) =>
						`<li style="--from: ${from}; --to: ${to}">${text.sources[index]} <data class="font-bold" value="${DATA.traffic[index]}">${DATA.traffic[index]}%</data></li>`,
				)
				.join("")}</ul></figure>`;
		case "gauge":
			return `<div class="grid" style="place-items: center">
				<label class="gauge inline-grid align-center gap-sm">
					<span class="sr-only">${text.target}</span>
					<meter min="0" max="100" low="40" high="70" optimum="100" value="${DATA.target}">${DATA.target}%</meter>
					<span class="lead" aria-hidden="true">${DATA.target}%</span>
				</label>
				<p style="margin: 0">${text.reached}</p>
			</div>`;
		case "table":
			return `<table class="w-full">
				<thead><tr><th scope="col">${text.order}</th><th scope="col">${text.customer}</th><th scope="col">${text.status}</th><th scope="col" class="text-end">${text.total}</th></tr></thead>
				<tbody>${DATA.orders
					.map(
						(order) =>
							`<tr><th scope="row"><a href="#${order.id.slice(1)}">${order.id}</a></th><td>${order.customer}</td><td>${badge(statusLabel(order.status, text), STATUS_HUE[order.status])}</td><td class="text-end">${order.total}</td></tr>`,
					)
					.join("")}</tbody>
			</table>`;
		case "timeline":
			return `<ol role="list" class="timeline">${text.events
				.map(
					([title, detail], index) =>
						`<li><hgroup><p><time datetime="${DATA.activity[index]}">${DATA.activity[index]}</time></p><h4 class="lead">${title}</h4></hgroup><p>${detail}</p></li>`,
				)
				.join("")}</ol>`;
		case "tasks":
			return `<ul role="list" class="tasks">${text.taskItems
				.map(
					(task) =>
						`<li><label><input type="checkbox"> ${task}</label><a href="#tasks">${text.open}</a></li>`,
				)
				.join("")}</ul>`;
		default:
			return `<p>${text.notesText}</p><button type="button">${text.notesAction}</button>`;
	}
}

mountDashboard({
	storageKey: "grid-board-demo-fylgja",
	menuItemClass: "w-full align",
	renderCard(card, text) {
		const el = document.createElement("article");
		const titleId = `${card.id}-title`;
		const title = cardTitle(card.type, text);

		el.className = "card";
		el.setAttribute("aria-labelledby", titleId);
		el.innerHTML = `
			<header class="card-header">
				<h3 id="${titleId}">${title}</h3>
				<button type="button" class="remove" aria-label="${text.remove} ${title}" data-remove data-grid-keep>${TRASH_ICON}</button>
			</header>
			<div class="card-content">${body(card.type, text)}</div>`;

		return el;
	},
	renderToast(message) {
		const toast = document.createElement("div");

		toast.className = "toast";
		toast.innerHTML = `${CHECK_ICON} ${message}`;

		return toast;
	},
});
