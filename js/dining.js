/**
 * ============================================================================
 * SECTION 11 — DINING AT THE WOK (EXPANDING PHOTO STRIPS) (js/dining.js)
 * ============================================================================
 */
import { WOK_DATA } from './data.js';
import * as U from './utils.js';

export function initDining() {
  const container = document.getElementById('dining-strips');
  const sectionEl = document.getElementById('dining');
  if (!container || !sectionEl) return;

  const strips = [];
  let openIndex = WOK_DATA.diningStrips.findIndex((s) => s.defaultOpen);
  if (openIndex < 0) openIndex = 1;

  let tapLocked = false;
  let tapScrollY = 0;

  function setOpen(idx) {
    if (idx === openIndex && strips[idx]?.classList.contains('is-open')) return;
    openIndex = idx;
    strips.forEach((el, i) => {
      const active = i === idx;
      el.classList.toggle('is-open', active);
      el.setAttribute('aria-expanded', active ? 'true' : 'false');
    });
  }

  WOK_DATA.diningStrips.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `dining-strip${idx === openIndex ? ' is-open' : ''}`;
    btn.setAttribute('role', 'listitem');
    btn.setAttribute('aria-expanded', idx === openIndex ? 'true' : 'false');
    btn.innerHTML = `
      <img class="dining-strip__img" src="${item.img}" srcset="${item.img.replace('.webp', '-sm.webp')} 480w, ${item.img} 900w" sizes="(max-width: 860px) 94vw, 480px" alt="${U.escapeHtml(item.displayTitle)}" width="800" height="600" loading="lazy" decoding="async" />
      <div class="dining-strip__scrim" aria-hidden="true"></div>
      <span class="dining-strip__vertical">${U.escapeHtml(item.label)}</span>
      <div class="dining-strip__open-copy">
        <div class="dining-strip__kicker">${U.escapeHtml(item.kicker)}</div>
        <div class="dining-strip__title">${U.escapeHtml(item.displayTitle)}</div>
        <p class="dining-strip__desc">${U.escapeHtml(item.caption)}</p>
      </div>
    `;

    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && U.getViewport().vw > 860) setOpen(idx);
    });
    btn.addEventListener('focus', () => setOpen(idx));
    btn.addEventListener('click', () => {
      setOpen(idx);
      tapLocked = true;
      tapScrollY = U.getViewport().scrollY;
    });

    container.appendChild(btn);
    strips.push(btn);
  });

  let stripRecs = strips.map((el) => U.trackRect(el));
  U.onResize(() => {
    stripRecs = strips.map((el) => U.trackRect(el));
  });

  U.Scheduler.register('dining-mobile-scroll', {
    el: sectionEl,
    fn: ({ scrollY, vh, vw, scrollDirty }) => {
      if (!scrollDirty || vw > 860) return false;
      if (tapLocked) {
        if (Math.abs(scrollY - tapScrollY) < vh * 0.34) return false;
        tapLocked = false;
      }

      const targetY = scrollY + vh * 0.55;
      let bestIdx = openIndex;
      let bestDist = Infinity;
      for (let i = 0; i < stripRecs.length; i++) {
        const rec = stripRecs[i];
        const mid = rec.top + rec.height * 0.5;
        const dist = Math.abs(mid - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      if (bestDist < vh * 0.35 && bestIdx !== openIndex) setOpen(bestIdx);
      return false;
    }
  });
}
