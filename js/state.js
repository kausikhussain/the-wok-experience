/**
 * ============================================================================
 * THE WOK — CENTRALIZED APPLICATION STATE (js/state.js)
 * ============================================================================
 * Holds shared reactive state across Hero, Table Builder, Menu Book, Venue
 * Explorer, and Reservations. Persists ONLY non-sensitive table pre-order
 * dish IDs & quantities in localStorage (`thewok_table_order_v1`).
 * Customer personal details (name, phone, special requests) are NEVER stored.
 * ============================================================================
 */
import { WOK_DATA } from './data.js';

const STORAGE_KEY = 'thewok_table_order_v1';

function loadPersistedOrder() {
  const map = new Map();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      for (const entry of parsed) {
        if (entry && typeof entry.id === 'string' && WOK_DATA.dishes[entry.id]) {
          const q = Math.max(1, Math.min(20, Math.round(Number(entry.qty) || 0)));
          if (q > 0) map.set(entry.id, q);
        }
      }
      return map;
    }
  } catch {
    // Ignore storage errors (private mode / quota / file restrictions)
  }
  return null;
}

function savePersistedOrder(orderMap) {
  try {
    const arr = [];
    orderMap.forEach((qty, id) => {
      if (qty > 0) arr.push({ id, qty });
    });
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
  } catch {
    // Graceful no-op
  }
}

const persisted = loadPersistedOrder();
const initialOrder = persisted !== null
  ? persisted
  : new Map([
      ['xlb', 2],
      ['wontons', 1],
      ['kungpao', 1]
    ]);

const state = {
  selectedDishIndex: 2, // Kung Pao Prawns (03 / 08)
  activeCategoryId: WOK_DATA.tableCategories[0].id,
  menuChapterIndex: 0,
  selectedZoneId: WOK_DATA.seatZones[3]?.id || WOK_DATA.seatZones[0].id,
  order: initialOrder, // Map<dishId, qty>
  lastDroppedId: null
};

const listeners = new Map(); // topic -> Set<fn>

function emit(topic, payload) {
  const set = listeners.get(topic);
  if (set) {
    set.forEach((fn) => fn(payload, state));
  }
}

export function subscribe(topic, fn) {
  if (!listeners.has(topic)) listeners.set(topic, new Set());
  listeners.get(topic).add(fn);
  return () => listeners.get(topic)?.delete(fn);
}

export function getState() {
  return state;
}

export function getOrderSummary() {
  let itemCount = 0;
  let total = 0;
  const lines = [];
  state.order.forEach((qty, id) => {
    const dish = WOK_DATA.dishes[id];
    if (!dish) return;
    itemCount += qty;
    total += dish.price * qty;
    lines.push({ id, dish, qty, lineTotal: dish.price * qty });
  });
  return { itemCount, total, lines };
}

export function addDishToOrder(dishId, qty = 1) {
  if (!WOK_DATA.dishes[dishId]) return;
  const cur = state.order.get(dishId) || 0;
  state.order.set(dishId, Math.min(20, cur + qty));
  state.lastDroppedId = dishId;
  savePersistedOrder(state.order);
  emit('order', getOrderSummary());
}

export function removeOneDishFromOrder(dishId) {
  const cur = state.order.get(dishId) || 0;
  if (cur <= 1) state.order.delete(dishId);
  else state.order.set(dishId, cur - 1);
  state.lastDroppedId = null;
  savePersistedOrder(state.order);
  emit('order', getOrderSummary());
}

export function clearOrder() {
  state.order.clear();
  state.lastDroppedId = null;
  savePersistedOrder(state.order);
  emit('order', getOrderSummary());
}

export function setSelectedDishIndex(idx) {
  state.selectedDishIndex = idx;
  emit('dish', idx);
}

export function setSelectedZone(zoneId) {
  state.selectedZoneId = zoneId;
  emit('zone', zoneId);
}
