/**
 * ============================================================================
 * SECTION 15 — FIRE & STEAM SPLIT WIPE (js/fire-steam.js)
 * ============================================================================
 */
import { WOK_DATA } from './data.js';
import * as U from './utils.js';

export function initFireSteam() {
  const section = document.getElementById('fire-steam');
  const frame = document.getElementById('fs-frame');
  const handle = document.getElementById('fs-handle');
  const marqueeTop = document.getElementById('fs-marquee-top');
  const marqueeBot = document.getElementById('fs-marquee-bottom');

  if (!frame || !handle) return;

  const marqueePhrase = WOK_DATA.fireAndSteam.marquee.repeat(4);
  const spanHTML = `<span class="fs-marquee__text">${U.escapeHtml(marqueePhrase)}</span>`;
  if (marqueeTop) marqueeTop.innerHTML = spanHTML + spanHTML;
  if (marqueeBot) marqueeBot.innerHTML = spanHTML + spanHTML;

  let wipePct = 50;
  let userTouched = false;
  let dragging = false;
  let phase = 0;

  function setWipe(pct) {
    wipePct = U.clamp(pct, 8, 92);
    frame.style.setProperty('--wipe', `${wipePct.toFixed(2)}%`);
    handle.setAttribute('aria-valuenow', String(Math.round(wipePct)));
  }

  function updateFromClientX(clientX) {
    const rect = frame.getBoundingClientRect();
    const pct = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    setWipe(pct);
  }

  frame.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button') && e.target !== handle) return;
    userTouched = true;
    dragging = true;
    frame.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  });

  frame.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  const stopDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    frame.releasePointerCapture?.(e.pointerId);
  };
  frame.addEventListener('pointerup', stopDrag);
  frame.addEventListener('pointercancel', stopDrag);

  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { userTouched = true; setWipe(wipePct - 5); }
    else if (e.key === 'ArrowRight') { userTouched = true; setWipe(wipePct + 5); }
  });

  U.Scheduler.register('fire-steam-sweep', {
    el: section,
    fn: ({ dt }) => {
      if (userTouched || U.prefersReducedMotion()) return false;
      phase += dt * 1.1;
      setWipe(50 + Math.sin(phase) * 18);
      return true;
    }
  });
}
