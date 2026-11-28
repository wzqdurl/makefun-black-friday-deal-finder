// Views: the HTML for a deal card and for the single-deal page.
//
// These functions only turn a deal object into markup. They never fetch anything,
// never touch state, and never know which filter is active — main.js decides that.

import { CHECKED_AT, VERDICT_LABELS } from "./data.js";

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saved(deal) {
  return deal.was - deal.price;
}

function esc(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const ICONS = {
  TVs: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="1.5"/><path d="M8 21h8M12 17v4"/></svg>',
  "Laptops & Tablets":
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M2 20h20"/></svg>',
  Audio:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="4" height="7" rx="1.5"/><rect x="17.5" y="13" width="4" height="7" rx="1.5"/></svg>',
  Gaming:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8h10a5 5 0 0 1 4.7 6.6l-.9 2.6a2.5 2.5 0 0 1-4.3 1L15 16H9l-1.5 2.2a2.5 2.5 0 0 1-4.3-1l-.9-2.6A5 5 0 0 1 7 8Z"/><path d="M8 11v3M6.5 12.5h3M16 11.5h.01M18 13.5h.01"/></svg>',
  "Phones & Wearables":
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18.5h2"/></svg>',
  "Home & Kitchen":
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10h16v2a8 8 0 0 1-16 0v-2Z"/><path d="M8 10V5M12 10V4M16 10V6"/></svg>',
  "Smart Home":
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
  Toys: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/><path d="M11 7h6v6M13 11V7M7 13v6h6"/></svg>',
};

export function iconFor(category) {
  return ICONS[category] ?? ICONS.Toys;
}

export function verdictChip(deal) {
  return `<span class="verdict verdict-${deal.verdict}">${VERDICT_LABELS[deal.verdict]}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card" data-id="${deal.id}">
    <header class="card-top">
      <span class="store store-${deal.store.toLowerCase().replace(" ", "-")}">${esc(deal.store)}</span>
      <span class="cat">${iconFor(deal.category)}${esc(deal.category)}</span>
    </header>
    <h3 class="card-name"><a href="#/deal/${deal.id}">${esc(deal.name)}</a></h3>
    <div class="price-row">
      <span class="price">${money(deal.price)}</span>
      <span class="was"><s>${money(deal.was)}</s></span>
      <span class="pct">−${pct}%</span>
    </div>
    <p class="save-line">You save ${money(saved(deal))}</p>
    <p class="card-note">${esc(deal.note)}</p>
    <footer class="card-foot">
      ${verdictChip(deal)}
      <a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
    </footer>
    <p class="checked">Checked ${esc(CHECKED_AT)} · Source: ${esc(deal.source)}</p>
  </article>`;
}

export function dealDetail(deal, related) {
  const pct = discountPct(deal);
  const rows = [
    ["Sale price", money(deal.price)],
    ["Usual price", money(deal.was)],
    ["You save", `${money(saved(deal))} (−${pct}%)`],
    ["Store", deal.store],
    ["Category", deal.category],
    ["Checked", CHECKED_AT],
    ["Source", deal.source],
  ];
  const relatedLinks = related
    .map(
      (r) =>
        `<li><a href="#/deal/${r.id}">${esc(r.name)}</a> — ${money(r.price)} at ${esc(r.store)} (−${discountPct(r)}%)</li>`,
    )
    .join("");
  return `<article class="detail">
    <p class="crumb"><a href="#/">← All deals</a> · ${esc(deal.category)} · ${esc(deal.store)}</p>
    <header class="detail-head">
      <span class="store store-${deal.store.toLowerCase().replace(" ", "-")}">${esc(deal.store)}</span>
      ${verdictChip(deal)}
    </header>
    <h2 class="detail-name">${esc(deal.name)}</h2>
    <div class="detail-prices">
      <span class="price big">${money(deal.price)}</span>
      <span class="was big"><s>${money(deal.was)}</s></span>
      <span class="pct big">−${pct}%</span>
    </div>
    <p class="save-line big">You save ${money(saved(deal))}.</p>
    <p class="detail-note">${esc(deal.note)}</p>
    ${deal.alsoAt ? `<p class="also-at">Same price also at ${deal.alsoAt.map(esc).join(", ")} — check the one you trust most.</p>` : ""}
    <a class="buy-btn" href="${esc(deal.url)}" target="_blank" rel="noopener">View this deal at ${esc(deal.store)} ↗</a>
    <section class="facts">
      <h3>How we checked it</h3>
      <table>
        ${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}
      </table>
      <p class="fine">Prices move fast on Black Friday. This price was live when we checked it — open the store link and confirm it before buying. If the price changed, the deal is gone, not wrong.</p>
    </section>
    ${
      related.length
        ? `<section class="related"><h3>More in ${esc(deal.category)}</h3><ul>${relatedLinks}</ul></section>`
        : ""
    }
  </article>`;
}

export function emptyState() {
  return `<div class="empty">
    <p class="empty-big">No deals match that.</p>
    <p>Try clearing the search, or pick a different category, store or discount.</p>
  </div>`;
}
