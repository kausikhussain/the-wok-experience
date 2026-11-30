/**
 * ============================================================================
 * SECTION 17 — IMMERSIVE VENUE EXPLORER (CSS ISOMETRIC 3D + 2D LIST)
 * ============================================================================
 * Clearly labelled illustrative floor-plan explorer for choosing a seating zone
 * preference (does not misrepresent live table availability).
 * ============================================================================
 */
import { WOK_DATA } from './data.js';
import * as U from './utils.js';
import { getState, setSelectedZone, subscribe } from './state.js';

export function initVenueExplorer(onAfterSelect) {
  const venueModal = document.getElementById('venue-modal');
  const venueClose = document.getElementById('venue-modal-close');
  const venueGrid = document.getElementById('venue-map-grid');
  const isoDeck = document.getElementById('venue-iso-deck');
  const confirmZoneBtn = document.getElementById('venue-confirm-btn');

  if (!venueModal || !venueGrid) return;

  let hydrated = false;
  let lastFocus = null;
  const appState = getState();

  function syncSelectionUI(zoneId) {
    venueGrid.querySelectorAll('[data-zone-id]').forEach((el) => {
      const active = el.dataset.zoneId === zoneId;
      el.classList.toggle('is-selected', active);
      el.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    isoDeck?.querySelectorAll('[data-iso-zone]').forEach((el) => {
      const active = el.dataset.isoZone === zoneId;
      el.classList.toggle('is-selected', active);
      el.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const z = WOK_DATA.seatZones.find((item) => item.id === zoneId);
    if (confirmZoneBtn && z) {
      confirmZoneBtn.textContent = `CONTINUE WITH ${z.name.toUpperCase()} →`;
    }
  }

  function hydrate() {
    if (hydrated) return;
    hydrated = true;

    if (isoDeck) {
      isoDeck.innerHTML = `
        <div class="iso-sea" aria-hidden="true"><span>ARABIAN SEA SHORELINE · WEST SUNSET</span></div>
        <div class="iso-zones">
          ${WOK_DATA.seatZones.map((z) => `
            <button type="button" class="iso-zone iso-zone--${z.mapPos}" data-iso-zone="${z.id}" aria-pressed="false">
              <span class="iso-zone__name">${U.escapeHtml(z.name)}</span>
              <span class="iso-zone__cap">${U.escapeHtml(z.seats)}</span>
            </button>
          `).join('')}
        </div>
      `;
      isoDeck.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-iso-zone]');
        if (!btn) return;
        setSelectedZone(btn.dataset.isoZone);
        syncSelectionUI(btn.dataset.isoZone);
      });
    }

    venueGrid.innerHTML = '';
    WOK_DATA.seatZones.forEach((zone) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'venue-zone-card';
      card.dataset.zoneId = zone.id;
      card.innerHTML = `
        <img src="${zone.img}" srcset="${zone.img.replace('.webp', '-sm.webp')} 420w, ${zone.img} 900w" sizes="(max-width: 600px) 88vw, 380px" alt="${U.escapeHtml(zone.name)}" width="380" height="180" loading="lazy" decoding="async" />
        <div class="venue-zone-card__body">
          <div class="venue-zone-card__name">${U.escapeHtml(zone.name)}</div>
          <div class="venue-zone-card__meta">${U.escapeHtml(zone.seats)} · ${U.escapeHtml(zone.vibe)}</div>
        </div>
      `;
      card.addEventListener('click', () => {
        setSelectedZone(zone.id);
        syncSelectionUI(zone.id);
      });
      venueGrid.appendChild(card);
    });

    syncSelectionUI(appState.selectedZoneId);
  }

  function openModal() {
    lastFocus = document.activeElement;
    hydrate();
    syncSelectionUI(getState().selectedZoneId);
    venueModal.inert = false;
    venueModal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => {
      venueModal.classList.add('is-open');
      venueClose?.focus();
    });
  }

  function closeModal() {
    venueModal.classList.remove('is-open');
    venueModal.setAttribute('aria-hidden', 'true');
    venueModal.inert = true;
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  confirmZoneBtn?.addEventListener('click', () => {
    closeModal();
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('[data-open-venue]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typeof onAfterSelect === 'function') onAfterSelect();
      openModal();
    });
  });

  venueClose?.addEventListener('click', closeModal);
  venueModal.addEventListener('click', (e) => {
    if (e.target === venueModal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && venueModal.classList.contains('is-open')) closeModal();
  });

  subscribe('zone', syncSelectionUI);
}
