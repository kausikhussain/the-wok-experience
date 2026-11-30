/**
 * ============================================================================
 * SECTION 16 — EVERY NIGHT HAS A MOOD (BAR NIGHTS MARQUEE) (js/bar-nights.js)
 * ============================================================================
 */
import { WOK_DATA } from './data.js';
import * as U from './utils.js';

export function initBarNights() {
  const marquee = document.getElementById('nights-marquee');
  const track = document.getElementById('nights-track');
  const pauseBtn = document.getElementById('nights-pause-btn');
  if (!marquee || !track) return;

  const baseCount = WOK_DATA.barNights.length;
  const doubled = WOK_DATA.barNights.concat(WOK_DATA.barNights);
  const cards = [];
  let manualPaused = U.prefersReducedMotion();

  function syncPausedState() {
    const anyOpen = cards.some((c) => c.classList.contains('is-open'));
    marquee.classList.toggle('is-paused', anyOpen || manualPaused);
    if (pauseBtn) {
      pauseBtn.setAttribute('aria-pressed', manualPaused ? 'true' : 'false');
      pauseBtn.textContent = manualPaused ? '▶ RESUME' : '❚❚ PAUSE';
    }
  }

  track.innerHTML = '';
  doubled.forEach((night, idx) => {
    const isClone = idx >= baseCount;
    const card = document.createElement('article');
    card.className = 'night-card';
    if (isClone) {
      card.setAttribute('aria-hidden', 'true');
      card.tabIndex = -1;
    } else {
      card.tabIndex = 0;
      card.setAttribute('aria-expanded', 'false');
    }

    card.innerHTML = `
      <div class="night-card__media">
        <img src="${night.img}" srcset="${night.img.replace('.webp', '-sm.webp')} 360w, ${night.img} 640w" sizes="(max-width: 720px) 260px, 296px" alt="${isClone ? '' : U.escapeHtml(night.title)}" width="480" height="360" loading="lazy" decoding="async" />
        <span class="night-card__pill">${U.escapeHtml(night.day)}</span>
      </div>
      <div class="night-card__bar">
        <h3 class="night-card__title">${U.escapeHtml(night.title)}</h3>
        <span class="night-card__arrow" aria-hidden="true">↗</span>
      </div>
      <div class="night-card__details">
        <div class="night-card__details-inner">
          <div class="night-card__meta-row">
            <span class="night-card__meta-label">Schedule</span>
            <span class="night-card__meta-val">${U.escapeHtml(night.when)}</span>
          </div>
          <p class="night-card__desc">${U.escapeHtml(night.desc)}</p>
        </div>
      </div>
    `;

    const toggleCard = () => {
      const willOpen = !card.classList.contains('is-open');
      cards.forEach((c) => {
        c.classList.remove('is-open');
        if (c.tabIndex === 0) c.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        card.classList.add('is-open');
        if (card.tabIndex === 0) card.setAttribute('aria-expanded', 'true');
      }
      syncPausedState();
    };

    card.addEventListener('click', toggleCard);
    if (!isClone) {
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleCard();
        }
      });
    }

    track.appendChild(card);
    cards.push(card);
  });

  pauseBtn?.addEventListener('click', () => {
    manualPaused = !manualPaused;
    syncPausedState();
  });

  syncPausedState();
}
