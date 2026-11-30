/**
 * ============================================================================
 * SECTION 12 — THE COCKTAIL REEL & JELLY RIBBON (js/cocktails.js)
 * ============================================================================
 */
import { WOK_DATA } from './data.js';
import * as U from './utils.js';

export function initCocktails() {
  const section = document.getElementById('cocktails');
  const viewport = document.getElementById('cocktails-viewport');
  const track = document.getElementById('cocktails-track');
  const fillEl = document.getElementById('cocktails-progress-fill');
  const labelEl = document.getElementById('cocktails-progress-label');
  const typingEl = document.getElementById('cocktail-typing');
  const cursorEl = document.getElementById('cocktail-cursor');

  const ribbonWrap = document.getElementById('jelly-ribbon');
  const bandPath = document.getElementById('jelly-band-path');
  const wavePath = document.getElementById('jellyWavePath');
  const textPathEl = document.getElementById('jelly-text-path');

  if (!section || !track || !viewport) return;

  const tilts = [-2.2, 1.8, -1.5, 2.1, -2.0, 1.6, -1.8, 2.0];
  const cards = [];
  track.innerHTML = '';

  WOK_DATA.cocktails.forEach((c, idx) => {
    const card = document.createElement('article');
    card.className = 'cocktail-card';
    card.style.setProperty('--base-tilt', `${tilts[idx % tilts.length]}deg`);
    card.dataset.baseTilt = String(tilts[idx % tilts.length]);
    card.innerHTML = `
      <span class="cocktail-card__num" aria-hidden="true">${U.escapeHtml(c.num)}</span>
      <div class="cocktail-card__frame">
        <img class="cocktail-card__img" src="${c.img}" srcset="${c.img.replace('.webp', '-sm.webp')} 360w, ${c.img} 640w" sizes="(max-width: 860px) 248px, 320px" alt="${U.escapeHtml(c.name)}" width="480" height="630" loading="lazy" decoding="async" />
        <div class="cocktail-card__scrim" aria-hidden="true"></div>
        <span class="cocktail-card__price">${U.formatINR(c.price)}</span>
        <div class="cocktail-card__meta">
          <h3 class="cocktail-card__name">${U.escapeHtml(c.name)}</h3>
          <p class="cocktail-card__desc">${U.escapeHtml(c.desc)}</p>
        </div>
      </div>
    `;
    track.appendChild(card);
    cards.push(card);
  });

  // Kinetic headline transformation settling cleanly on DELICIOUS.
  if (typingEl && !U.prefersReducedMotion()) {
    const words = ['WILDLY', 'SERIOUSLY', 'DELICIOUSLY', 'DELICIOUS.'];
    let typingStarted = false;

    const startTyping = () => {
      if (typingStarted) return;
      typingStarted = true;
      let wi = 0;
      let charIdx = words[0].length;
      let deleting = true;

      function step() {
        const word = words[wi];
        const isFinal = wi === words.length - 1;
        if (!deleting) {
          charIdx++;
          typingEl.textContent = word.slice(0, charIdx);
          if (charIdx >= word.length) {
            if (isFinal) {
              cursorEl?.classList.add('is-settled');
              return;
            }
            deleting = true;
            setTimeout(step, 740);
            return;
          }
          setTimeout(step, 54);
        } else {
          charIdx--;
          typingEl.textContent = word.slice(0, Math.max(0, charIdx)) || '\u00A0';
          if (charIdx <= 0) {
            deleting = false;
            wi++;
            setTimeout(step, 170);
            return;
          }
          setTimeout(step, 32);
        }
      }
      typingEl.textContent = words[0];
      setTimeout(step, 600);
    };

    const obs = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        startTyping();
        obs.disconnect();
      }
    }, { threshold: 0.25 });
    obs.observe(section);
  } else if (typingEl) {
    typingEl.textContent = 'DELICIOUS.';
    cursorEl?.classList.add('is-settled');
  }

  const sectionRec = U.trackRect(section);
  let maxX = 0;
  let holdPx = 220;
  let currentX = 0;
  let lastShownIdx = -1;
  let lastProgressScale = -1;

  function layoutReel() {
    const { vw, vh } = U.getViewport();
    if (vw <= 860) {
      section.style.height = '';
      track.style.transform = '';
      maxX = 0;
      cards.forEach((c) => {
        c.style.transform = `rotate(${c.dataset.baseTilt}deg)`;
      });
      return;
    }
    const trackWidth = track.scrollWidth;
    maxX = Math.max(0, trackWidth - vw + 48);
    holdPx = Math.round(vh * 0.22);
    section.style.height = `${vh + maxX + 2 * holdPx}px`;
    U.measureRects();
  }

  function updateProgressUI(p) {
    const idx = Math.min(WOK_DATA.cocktails.length, Math.max(1, Math.round(p * (WOK_DATA.cocktails.length - 1)) + 1));
    const scale = Math.max(0.125, p);
    if (Math.abs(scale - lastProgressScale) > 0.004) {
      fillEl.style.transform = `scaleX(${scale.toFixed(3)})`;
      lastProgressScale = scale;
    }
    if (idx !== lastShownIdx) {
      labelEl.textContent = `${String(idx).padStart(2, '0')} / 08`;
      lastShownIdx = idx;
    }
  }

  U.Scheduler.register('cocktails-reel', {
    el: section,
    fn: ({ scrollY, vh, vw, scrollDirty }) => {
      if (vw <= 860 || maxX <= 0) return false;
      const span = Math.max(1, sectionRec.height - vh - 2 * holdPx);
      const p = U.clamp((scrollY - sectionRec.top - holdPx) / span, 0, 1);
      const targetX = -p * maxX;
      const diff = targetX - currentX;

      if (Math.abs(diff) < 0.25 && !scrollDirty) {
        if (currentX !== targetX) {
          currentX = targetX;
          track.style.transform = `translate3d(${currentX.toFixed(1)}px, 0, 0)`;
          cards.forEach((c) => {
            c.style.transform = `rotate(${c.dataset.baseTilt}deg)`;
          });
        }
        return false;
      }

      currentX += diff * (U.prefersReducedMotion() ? 1 : 0.12);
      track.style.transform = `translate3d(${currentX.toFixed(1)}px, 0, 0)`;

      const velTilt = U.prefersReducedMotion() ? 0 : U.clamp(diff * 0.018, -7, 7);
      for (let i = 0; i < cards.length; i++) {
        const base = Number(cards[i].dataset.baseTilt);
        cards[i].style.transform = `rotate(${(base + velTilt).toFixed(2)}deg)`;
      }

      updateProgressUI(p);
      return Math.abs(targetX - currentX) >= 0.25;
    }
  });

  viewport.addEventListener('scroll', () => {
    if (U.getViewport().vw > 860) return;
    const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
    updateProgressUI(U.clamp(viewport.scrollLeft / maxScroll, 0, 1));
  }, { passive: true });

  // Interactive Jelly Ribbon
  if (textPathEl && wavePath && bandPath && ribbonWrap) {
    textPathEl.textContent = WOK_DATA.jellyRibbonText.repeat(4);

    const ptsCount = 13;
    const ptsX = Array.from({ length: ptsCount }, (_, i) => -100 + i * (1640 / (ptsCount - 1)));
    const ptsY = new Array(ptsCount).fill(55);
    const ptsVy = new Array(ptsCount).fill(0);

    let mouseX = -9999;
    let mouseY = -9999;
    let prevMouseY = 55;
    let pointerInside = false;
    let ribbonPhase = 0;
    let textOffsetPct = 0;

    ribbonWrap.addEventListener('pointermove', (e) => {
      const rect = ribbonWrap.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 1440;
      const curY = ((e.clientY - rect.top) / rect.height) * 110;
      const impulse = U.clamp((curY - prevMouseY) * 0.6, -18, 18);
      prevMouseY = curY;
      mouseY = curY;
      pointerInside = true;

      for (let i = 0; i < ptsCount; i++) {
        const d = Math.abs(ptsX[i] - mouseX);
        if (d < 220) {
          const weight = 1 - d / 220;
          ptsVy[i] += impulse * weight * 0.45 + (curY < 55 ? 3.5 : -3.5) * weight;
        }
      }
    });

    ribbonWrap.addEventListener('pointerleave', () => { pointerInside = false; });

    function buildSplineD() {
      let d = `M ${ptsX[0].toFixed(1)},${ptsY[0].toFixed(1)}`;
      for (let i = 0; i < ptsCount - 1; i++) {
        const mx = ((ptsX[i] + ptsX[i + 1]) * 0.5).toFixed(1);
        const my = ((ptsY[i] + ptsY[i + 1]) * 0.5).toFixed(1);
        d += ` Q ${ptsX[i].toFixed(1)},${ptsY[i].toFixed(1)} ${mx},${my}`;
      }
      d += ` L ${ptsX[ptsCount - 1].toFixed(1)},${ptsY[ptsCount - 1].toFixed(1)}`;
      return d;
    }

    U.Scheduler.register('jelly-ribbon', {
      el: section,
      fn: ({ dt }) => {
        if (U.prefersReducedMotion()) return false;
        ribbonPhase += dt * 1.45;
        textOffsetPct = (textOffsetPct - dt * 2.2) % 25;
        textPathEl.setAttribute('startOffset', `${textOffsetPct.toFixed(2)}%`);

        for (let i = 0; i < ptsCount; i++) {
          let targetY = 55 + Math.sin(ribbonPhase + i * 0.72) * 14;
          if (pointerInside) {
            const dist = Math.abs(ptsX[i] - mouseX);
            if (dist < 220) {
              targetY += (mouseY - 55) * 0.45 * (1 - dist / 220);
            }
          }
          const force = (targetY - ptsY[i]) * 0.14;
          ptsVy[i] = (ptsVy[i] + force) * 0.84;
          ptsY[i] = U.clamp(ptsY[i] + ptsVy[i], 20, 90);
        }

        const d = buildSplineD();
        wavePath.setAttribute('d', d);
        bandPath.setAttribute('d', d);
        return true;
      }
    });
  }

  U.onResize(layoutReel);
  layoutReel();
  updateProgressUI(0);
}
