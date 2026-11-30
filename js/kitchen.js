/**
 * ============================================================================
 * SECTION 10 — THE KITCHEN & CURATED DINING SETS (js/kitchen.js)
 * ============================================================================
 * Computes genuine à-la-carte component value directly from `WOK_DATA.dishes`
 * without fabricated ratings, review counts, or invented discounts.
 * ============================================================================
 */
import { WOK_DATA } from './data.js';
import * as U from './utils.js';
import { addDishToOrder } from './state.js';

export function initKitchen() {
  const grid = document.getElementById('combos-grid');
  if (!grid) return;

  grid.innerHTML = '';
  WOK_DATA.combos.forEach((combo) => {
    const componentSum = (combo.dishIds || []).reduce((acc, id) => {
      return acc + (WOK_DATA.dishes[id]?.price || 0);
    }, 0);
    const saving = Math.max(0, componentSum - combo.price);
    const showBreakdown = componentSum > combo.price;

    const card = document.createElement('article');
    card.className = 'combo-card';
    card.innerHTML = `
      <div class="combo-card__media">
        <img src="${combo.img}" srcset="${combo.img.replace('.webp', '-sm.webp')} 420w, ${combo.img} 720w" sizes="(max-width: 620px) 92vw, (max-width: 1100px) 45vw, 340px" alt="${U.escapeHtml(combo.title)}" width="640" height="480" loading="lazy" decoding="async" />
        <span class="combo-card__tag">${U.escapeHtml(combo.tag)}</span>
        <span class="combo-card__cat">${U.escapeHtml(combo.category)}</span>
        <span class="combo-card__rating">${U.escapeHtml(combo.metaPill)}</span>
      </div>
      <div class="combo-card__body">
        <h3 class="combo-card__title">${U.escapeHtml(combo.title)}</h3>
        <p class="combo-card__sub">${U.escapeHtml(combo.subline)}</p>
        <div class="combo-card__foot">
          <div class="combo-card__prices">
            ${showBreakdown ? `<span class="combo-card__old" title="À la carte sum">${U.formatINR(componentSum)}</span>` : ''}
            <span class="combo-card__new">${U.formatINR(combo.price)}</span>
          </div>
          <button type="button" class="combo-card__save">
            ${showBreakdown ? `Set · Save ${U.formatINR(saving)}` : 'Add dishes'}
          </button>
        </div>
      </div>
    `;

    card.querySelector('.combo-card__save').addEventListener('click', () => {
      (combo.dishIds || []).forEach((id) => addDishToOrder(id, 1));
      U.announce(`Added ${combo.title} dishes to your table.`);
      document.getElementById('table-builder')?.scrollIntoView({ behavior: 'smooth' });
    });
    grid.appendChild(card);
  });
}
