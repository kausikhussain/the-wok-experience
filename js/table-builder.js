/**
 * ============================================================================
 * SECTION 09 — SET YOUR OWN TABLE (js/table-builder.js)
 * ============================================================================
 */
import { WOK_DATA } from './data.js';
import * as U from './utils.js';
import {
  getState,
  getOrderSummary,
  addDishToOrder,
  removeOneDishFromOrder,
  clearOrder,
  subscribe
} from './state.js';

export function initTableBuilder() {
  const tabsHost = document.getElementById('builder-tabs');
  const listHost = document.getElementById('builder-list');
  const slotsHost = document.getElementById('builder-table-slots');
  const emptyHint = document.getElementById('builder-empty-hint');

  const ticketEl = document.getElementById('table-ticket');
  const ticketCountEl = document.getElementById('ticket-count');
  const ticketItemsEl = document.getElementById('ticket-items');
  const ticketTotalEl = document.getElementById('ticket-total');
  const clearBtn = document.getElementById('ticket-clear');
  const orderCta = document.getElementById('ticket-order-cta');

  const mobileBar = document.getElementById('mobile-ticket-bar');
  const mobileCount = document.getElementById('mobile-ticket-count');
  const mobileTotal = document.getElementById('mobile-ticket-total');

  if (!tabsHost || !listHost || !slotsHost) return;

  const TABLE_SPOTS = [
    { x: 50, y: 24 },
    { x: 75, y: 38 },
    { x: 72, y: 67 },
    { x: 43, y: 74 },
    { x: 24, y: 50 },
    { x: 50, y: 49 },
    { x: 30, y: 27 },
    { x: 74, y: 22 },
    { x: 26, y: 73 },
    { x: 64, y: 80 }
  ];

  const state = getState();

  function triggerHaptic() {
    try {
      navigator.vibrate?.(10);
    } catch {
      // Ignore if unsupported
    }
  }

  function renderTabs() {
    tabsHost.innerHTML = '';
    WOK_DATA.tableCategories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `builder-tab${cat.id === state.activeCategoryId ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', cat.id === state.activeCategoryId ? 'true' : 'false');
      btn.textContent = cat.label;
      btn.addEventListener('click', () => {
        state.activeCategoryId = cat.id;
        renderTabs();
        renderDishList();
      });
      tabsHost.appendChild(btn);
    });
  }

  function renderDishList() {
    const cat = WOK_DATA.tableCategories.find((c) => c.id === state.activeCategoryId) || WOK_DATA.tableCategories[0];
    listHost.innerHTML = '';
    cat.dishIds.forEach((id) => {
      const d = WOK_DATA.dishes[id];
      if (!d) return;
      const qty = state.order.get(id) || 0;

      const row = document.createElement('div');
      row.className = 'builder-row';
      row.innerHTML = `
        <div class="builder-row__thumb-wrap">
          <img class="builder-row__thumb" src="${d.imgSmall}" alt="${U.escapeHtml(d.name)}" width="68" height="68" loading="lazy" decoding="async" />
          ${qty > 0 ? `<span class="builder-row__badge">${qty}</span>` : ''}
        </div>
        <div>
          <div class="builder-row__name-wrap">
            <span class="builder-row__name">${U.escapeHtml(d.name.toUpperCase())}</span>
            <span class="diet-dot ${d.veg ? 'diet-dot--veg' : 'diet-dot--nonveg'}" role="img" aria-label="${d.veg ? 'Vegetarian' : 'Non-vegetarian'}"></span>
          </div>
          <p class="builder-row__desc">${U.escapeHtml(d.shortDesc)}</p>
        </div>
        <span class="builder-row__price">${U.formatINR(d.price)}</span>
        <button type="button" class="builder-row__add" aria-label="Add ${U.escapeHtml(d.name)} to table">+</button>
      `;
      row.querySelector('.builder-row__add').addEventListener('click', () => {
        triggerHaptic();
        addDishToOrder(id, 1);
        U.announce(`Added ${d.name} to your table. Total ${U.formatINR(getOrderSummary().total)}.`);
      });
      listHost.appendChild(row);
    });
  }

  function renderTablePlates(summary) {
    slotsHost.innerHTML = '';
    emptyHint.classList.toggle('is-hidden', summary.lines.length > 0);

    summary.lines.slice(0, TABLE_SPOTS.length).forEach((line, idx) => {
      const spot = TABLE_SPOTS[idx];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `table-plate${line.id === state.lastDroppedId ? ' is-dropping' : ''}`;
      btn.style.left = `${spot.x}%`;
      btn.style.top = `${spot.y}%`;
      btn.setAttribute('aria-label', `${line.qty > 1 ? `× ${line.qty} ` : ''}${line.dish.name}. Tap to remove one.`);
      btn.innerHTML = `
        <img class="table-plate__img" src="${line.dish.imgSmall}" alt="${U.escapeHtml(line.dish.name)}" width="140" height="140" decoding="async" />
        ${line.qty > 1 ? `<span class="table-plate__qty" aria-hidden="true">× ${line.qty}</span>` : ''}
      `;
      btn.addEventListener('click', () => {
        removeOneDishFromOrder(line.id);
        U.announce(`Removed one ${line.dish.name} from your table.`);
      });
      slotsHost.appendChild(btn);
    });
  }

  function renderTicket(summary) {
    ticketCountEl.textContent = `— ${summary.itemCount} ${summary.itemCount === 1 ? 'ITEM' : 'ITEMS'}`;
    ticketTotalEl.textContent = U.formatINR(summary.total);
    mobileCount.textContent = String(summary.itemCount);
    mobileTotal.textContent = U.formatINR(summary.total);

    if (summary.lines.length === 0) {
      ticketItemsEl.innerHTML = '<p class="table-ticket__empty">Tap + on any dish to drop it onto your table.</p>';
      return;
    }

    ticketItemsEl.innerHTML = '';
    summary.lines.forEach((line) => {
      const row = document.createElement('div');
      row.className = 'table-ticket__line';
      const qtyPrefix = line.qty > 1 ? `${line.qty} × ` : '';
      row.innerHTML = `
        <span class="table-ticket__line-name">${U.escapeHtml(qtyPrefix + line.dish.name)}</span>
        <span class="table-ticket__line-price">${U.formatINR(line.lineTotal)}</span>
        <button type="button" class="table-ticket__line-remove" aria-label="Remove one ${U.escapeHtml(line.dish.name)}">−</button>
      `;
      row.querySelector('.table-ticket__line-remove').addEventListener('click', () => {
        removeOneDishFromOrder(line.id);
        U.announce(`Removed one ${line.dish.name}.`);
      });
      ticketItemsEl.appendChild(row);
    });
  }

  function renderAll(summary = getOrderSummary()) {
    renderDishList();
    renderTablePlates(summary);
    renderTicket(summary);
  }

  clearBtn.addEventListener('click', () => {
    clearOrder();
    U.announce('Table pre-order cleared.');
  });

  orderCta.addEventListener('click', () => {
    const summary = getOrderSummary();
    if (summary.itemCount === 0) {
      addDishToOrder('xlb', 1);
      addDishToOrder('kungpao', 1);
    }
    ticketEl.classList.remove('is-sheet-open');
    mobileBar.setAttribute('aria-expanded', 'false');
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  });

  mobileBar.addEventListener('click', () => {
    const next = !ticketEl.classList.contains('is-sheet-open');
    ticketEl.classList.toggle('is-sheet-open', next);
    mobileBar.setAttribute('aria-expanded', next ? 'true' : 'false');
  });

  subscribe('order', renderAll);
  renderTabs();
  renderAll();
}
