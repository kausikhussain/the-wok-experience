/**
 * ============================================================================
 * SECTION 13 — OFFERS PROMO SLIDER (js/offers.js)
 * ============================================================================
 */
import { WOK_DATA } from './data.js';
import * as U from './utils.js';

export function initOffers() {
  const shell = document.getElementById('offers-shell');
  const viewport = document.getElementById('offers-viewport');
  const track = document.getElementById('offers-track');
  const dotsHost = document.getElementById('offers-dots');
  const prevBtn = document.getElementById('offers-prev');
  const nextBtn = document.getElementById('offers-next');
  const pauseBtn = document.getElementById('offers-pause');

  if (!track || !dotsHost || !shell) return;

  const total = WOK_DATA.offers.length;
  let index = 0;
  let userPaused = U.prefersReducedMotion();
  let hoverPaused = false;
  let timerId = 0;

  const propCoords = [
    { top: '-14px', left: '-18px', rot: '-22deg' },
    { top: '-22px', right: '62px', rot: '18deg' },
    { bottom: '28px', right: '-18px', rot: '26deg' },
    { bottom: '-18px', left: '34%', rot: '-16deg' },
    { bottom: '18px', left: '-22px', rot: '14deg' }
  ];

  track.innerHTML = '';
  dotsHost.innerHTML = '';
  const dotBtns = [];

  WOK_DATA.offers.forEach((offer, i) => {
    const slide = document.createElement('div');
    slide.className = 'offer-slide';

    const propsHtml = (offer.props || []).map((key, pIdx) => {
      const sp = WOK_DATA.propSprites[key];
      const pos = propCoords[pIdx % propCoords.length];
      if (!sp) return '';
      const stylePos = [
        pos.top ? `top:${pos.top}` : `bottom:${pos.bottom}`,
        pos.left ? `left:${pos.left}` : `right:${pos.right}`,
        `transform:rotate(${pos.rot})`
      ].join(';');
      return `<img class="offer-slide__prop" src="${sp.src}" alt="" style="${stylePos}" width="56" height="56" loading="lazy" decoding="async" />`;
    }).join('');

    slide.innerHTML = `
      <div class="offer-slide__copy">
        <div class="offer-slide__brand">THE WOK<small>CHINESE KITCHEN · SAMPLE PREVIEW</small></div>
        <span class="offer-slide__eyebrow">${U.escapeHtml(offer.eyebrow)}</span>
        <h3 class="offer-slide__title">${U.escapeHtml(offer.titleMain)}</h3>
        <p class="offer-slide__subtitle">${U.escapeHtml(offer.titleSub)}</p>
        <span class="offer-slide__schedule">${U.escapeHtml(offer.schedule)}</span>
        <div class="offer-slide__bottom-row">
          <a href="${offer.ctaAction}" class="pill-btn pill-btn--yellow">${U.escapeHtml(offer.ctaText)}</a>
          <div class="offer-slide__delivery">
            <strong>${U.escapeHtml(offer.noteTop)}</strong>
            <span>${U.escapeHtml(offer.noteBottom)}</span>
          </div>
        </div>
      </div>

      <div class="offer-slide__visual">
        <div class="offer-slide__orbit">
          <div class="offer-slide__orbit-ring" aria-hidden="true"></div>
          <img class="offer-slide__dish" src="${offer.dishImg}" alt="${U.escapeHtml(offer.dishAlt)}" width="320" height="320" loading="lazy" decoding="async" />
          ${propsHtml}
          <div class="offer-slide__stamp">
            <span class="offer-slide__stamp-top">${U.escapeHtml(offer.stampTop)}</span>
            <span class="offer-slide__stamp-mid">${offer.stampLeft ? `<small>${U.escapeHtml(offer.stampLeft)}</small>` : ''}${U.escapeHtml(offer.stampHighlight)}</span>
            <span class="offer-slide__stamp-bot">${U.escapeHtml(offer.stampBottom)}</span>
          </div>
        </div>
      </div>
    `;
    track.appendChild(slide);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `offers-dot${i === 0 ? ' is-active' : ''}`;
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Slide ${i + 1}: ${offer.titleMain} ${offer.titleSub}`);
    dot.addEventListener('click', () => goTo(i));
    dotsHost.appendChild(dot);
    dotBtns.push(dot);
  });

  function syncPauseBtn() {
    if (!pauseBtn) return;
    pauseBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
    pauseBtn.textContent = userPaused ? '▶ PLAY' : '❚❚ PAUSE';
  }

  function restartTimer() {
    clearInterval(timerId);
    if (userPaused || hoverPaused || U.prefersReducedMotion()) return;
    timerId = setInterval(() => goTo(index + 1), 5500);
  }

  function goTo(nextIdx) {
    index = ((nextIdx % total) + total) % total;
    track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
    dotBtns.forEach((d, i) => {
      d.classList.toggle('is-active', i === index);
      d.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });
    restartTimer();
  }

  prevBtn.addEventListener('click', () => goTo(index - 1));
  nextBtn.addEventListener('click', () => goTo(index + 1));

  pauseBtn?.addEventListener('click', () => {
    userPaused = !userPaused;
    syncPauseBtn();
    restartTimer();
  });

  shell.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goTo(index - 1);
    if (e.key === 'ArrowRight') goTo(index + 1);
  });

  shell.addEventListener('pointerenter', () => { hoverPaused = true; clearInterval(timerId); });
  shell.addEventListener('pointerleave', () => { hoverPaused = false; restartTimer(); });
  shell.addEventListener('focusin', () => { hoverPaused = true; clearInterval(timerId); });
  shell.addEventListener('focusout', () => { hoverPaused = false; restartTimer(); });

  let startX = 0;
  let swiping = false;
  viewport.addEventListener('pointerdown', (e) => {
    hoverPaused = true;
    clearInterval(timerId);
    swiping = true;
    startX = e.clientX;
  });
  viewport.addEventListener('pointerup', (e) => {
    if (!swiping) return;
    swiping = false;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 42) {
      goTo(dx < 0 ? index + 1 : index - 1);
    } else {
      hoverPaused = false;
      restartTimer();
    }
  });

  syncPauseBtn();
  restartTimer();
}
