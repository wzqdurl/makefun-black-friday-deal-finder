// App: state, filtering, sorting, routing, and rendering for the deal finder.
//
// The whole site is three moves: load the deals from data.js, keep one small state
// object (search text, category, store, minimum discount, sort), and re-render the
// list whenever that state changes. A hash route (#/deal/<id>) opens a single deal;
// anything else shows the list.

import { CHECKED_AT, CATEGORIES, STORES, DEALS, VERDICT_RANK } from "./data.js";
import { dealCard, dealDetail, emptyState, discountPct, money, saved } from "./views.js";

const state = {
  q: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  sort: "best",
};

const listEl = document.getElementById("deal-list");
const countEl = document.getElementById("result-count");
const summaryEl = document.getElementById("summary");
const searchEl = document.getElementById("search");
const sortEl = document.getElementById("sort");
const catEl = document.getElementById("cat-chips");
const storeEl = document.getElementById("store-chips");
const discEl = document.getElementById("disc-chips");

function applyFilters(deals) {
  const q = state.q.trim().toLowerCase();
  return deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (q && !(d.name.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q)))
      return false;
    return true;
  });
}

function applySort(deals) {
  const sorted = [...deals];
  if (state.sort === "discount") sorted.sort((a, b) => discountPct(b) - discountPct(a));
  else if (state.sort === "price-low") sorted.sort((a, b) => a.price - b.price);
  else if (state.sort === "price-high") sorted.sort((a, b) => b.price - a.price);
  else if (state.sort === "savings") sorted.sort((a, b) => saved(b) - saved(a));
  else sorted.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPct(b) - discountPct(a));
  return sorted;
}

function renderSummary() {
  const totalSaved = DEALS.reduce((sum, d) => sum + saved(d), 0);
  const avgPct = Math.round(DEALS.reduce((sum, d) => sum + discountPct(d), 0) / DEALS.length);
  const lowestCount = DEALS.filter((d) => d.verdict === "lowest").length;
  const biggest = DEALS.reduce((a, b) => (discountPct(b) > discountPct(a) ? b : a));
  summaryEl.innerHTML = `
    <div class="stat"><span class="stat-num">${DEALS.length}</span><span class="stat-label">deals checked today</span></div>
    <div class="stat"><span class="stat-num">${money(totalSaved)}</span><span class="stat-label">total savings if you bought them all</span></div>
    <div class="stat"><span class="stat-num">${avgPct}%</span><span class="stat-label">average discount</span></div>
    <div class="stat"><span class="stat-num">${lowestCount}</span><span class="stat-label">lowest price ever</span></div>
    <div class="stat wide"><span class="stat-label">Biggest cut:</span><span class="stat-text">${biggest.name} — ${money(biggest.price)} (was ${money(biggest.was)}, −${discountPct(biggest)}%)</span></div>`;
}

function renderChips(el, options, current, key) {
  el.innerHTML = options
    .map(
      (opt) =>
        `<button type="button" class="chip${opt.value === current ? " active" : ""}" data-key="${key}" data-value="${opt.value}">${opt.label}</button>`,
    )
    .join("");
}

function renderList() {
  const filtered = applySort(applyFilters(DEALS));
  countEl.textContent =
    filtered.length === DEALS.length
      ? `Showing all ${DEALS.length} deals`
      : `Showing ${filtered.length} of ${DEALS.length} deals`;
  listEl.innerHTML = filtered.length ? filtered.map(dealCard).join("") : emptyState();
  listEl.classList.toggle("single", filtered.length === 1);
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    location.hash = "#/";
    return;
  }
  const related = DEALS.filter((d) => d.category === deal.category && d.id !== deal.id).slice(0, 4);
  listEl.innerHTML = dealDetail(deal, related);
  countEl.textContent = "One deal, checked.";
  document.title = `${deal.name} — ${money(deal.price)} at ${deal.store} · Black Friday, Checked.`;
  window.scrollTo(0, 0);
}

function route() {
  const hash = location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) renderDetail(match[1]);
  else {
    document.title = "Black Friday, Checked. — 24 real deals, verified today";
    renderList();
  }
}

function renderAll() {
  renderChips(catEl, [{ value: "All", label: "All categories" }, ...CATEGORIES.map((c) => ({ value: c, label: c }))], state.category, "category");
  renderChips(storeEl, [{ value: "All", label: "All stores" }, ...STORES.map((s) => ({ value: s, label: s }))], state.store, "store");
  renderChips(
    discEl,
    [
      { value: 0, label: "Any discount" },
      { value: 20, label: "20%+ off" },
      { value: 40, label: "40%+ off" },
      { value: 50, label: "50%+ off" },
    ],
    state.minDiscount,
    "minDiscount",
  );
  renderSummary();
  route();
}

document.querySelector(".filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  const key = btn.dataset.key;
  state[key] = key === "minDiscount" ? Number(btn.dataset.value) : btn.dataset.value;
  if (location.hash.startsWith("#/deal/")) location.hash = "#/";
  renderAll();
});

searchEl.addEventListener("input", () => {
  state.q = searchEl.value;
  if (location.hash.startsWith("#/deal/")) location.hash = "#/";
  renderList();
});

sortEl.addEventListener("change", () => {
  state.sort = sortEl.value;
  renderList();
});

window.addEventListener("hashchange", route);

document.getElementById("checked-line").textContent = `Every price on this page was checked on ${CHECKED_AT}. Prices move fast — re-check before you buy.`;

renderAll();
