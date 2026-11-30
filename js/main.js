/**
 * ============================================================================
 * THE WOK — APPLICATION ORCHESTRATOR, INTRO, CHROME & FOOTER (js/main.js)
 * ============================================================================
 */
import { WOK_DATA } from './data.js';
import * as U from './utils.js';
import { initHero } from './hero.js';

function initOpeningReveal() {
  const overlay = document.getElementById('intro-overlay');
  if (!overlay) return;

  let alreadySeen = false;
  try {
    alreadySeen = window.sessionStorage.getItem('thewok_intro_seen') === '1';
  } catch {
    alreadySeen = false;
  }

  if (alreadySeen || U.prefersReducedMotion()) {
    overlay.remove();
    return;
  }

  overlay.classList.add('is-active');
  const dismiss = () => {
    if (overlay.dataset.closed === '1') return;
    overlay.dataset.closed = '1';
    overlay.classList.add('is-leaving');
    try {
      window.sessionStorage.setItem('thewok_intro_seen', '1');
    } catch {
      // ignore
    }
    setTimeout(() => overlay.remove(), 340);
  };

  overlay.querySelector('#intro-skip')?.addEventListener('click', dismiss);
  setTimeout(dismiss, 620);
}

document.addEventListener('DOMContentLoaded', () => {
  initOpeningReveal();

  // 1. Hydrate Bottom Ticker from data.js
  const tickerTrack = document.getElementById('bottom-ticker-track');
  const tickerToggle = document.getElementById('ticker-pause-btn');
  if (tickerTrack) {
    const items = WOK_DATA.ticker
      .map((txt) => `<span class="bottom-ticker__item">${U.escapeHtml(txt)}</span><span class="bottom-ticker__star" aria-hidden="true">✦</span>`)
      .join('');
    tickerTrack.innerHTML =
      `<div class="bottom-ticker__group">${items}</div>` +
      `<div class="bottom-ticker__group" aria-hidden="true">${items}</div>`;

    let tickerPaused = U.prefersReducedMotion();
    const syncTicker = () => {
      tickerTrack.style.animationPlayState = tickerPaused ? 'paused' : 'running';
      if (tickerToggle) {
        tickerToggle.setAttribute('aria-pressed', tickerPaused ? 'true' : 'false');
        tickerToggle.textContent = tickerPaused ? '▶' : '❚❚';
      }
    };
    tickerToggle?.addEventListener('click', () => {
      tickerPaused = !tickerPaused;
      syncTicker();
    });
    syncTicker();
  }

  // 2. Hydrate Footer Info & Opening Hours cleanly from data.js
  const footerAddr = document.getElementById('footer-address');
  const footerHours = document.getElementById('footer-hours');
  const footerContact = document.getElementById('footer-contact');

  if (footerAddr) footerAddr.textContent = WOK_DATA.restaurant.address;
  if (footerHours) {
    footerHours.innerHTML = WOK_DATA.restaurant.footerHoursSummary
      .map((row) => `<div class="footer-hours__row"><span>${U.escapeHtml(row.days)}</span><span>${U.escapeHtml(row.time)}</span></div>`)
      .join('');
  }
  if (footerContact) {
    footerContact.innerHTML = `
      <span>${U.escapeHtml(WOK_DATA.restaurant.phone)}</span>
      <span>${U.escapeHtml(WOK_DATA.restaurant.email)}</span>
      <span>${U.escapeHtml(WOK_DATA.restaurant.socialLabel)}</span>
      <span>${U.escapeHtml(WOK_DATA.restaurant.directionsLabel)}</span>
    `;
  }

  // 2b. Keep Restaurant JSON-LD schema synced with data.js single source of truth
  const jsonLdEl = document.getElementById('restaurant-jsonld');
  if (jsonLdEl) {
    const hoursSpecs = Object.values(WOK_DATA.restaurant.openingHours || {})
      .filter((h) => !h.closed && h.open && h.close)
      .map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.day,
        opens: h.open,
        closes: h.close
      }));
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: WOK_DATA.restaurant.fullName,
      url: 'https://the-wok-experience.vercel.app/',
      image: 'https://the-wok-experience.vercel.app/assets/img/og-image.jpg',
      servesCuisine: ['Chinese', 'Sichuan', 'Cantonese', 'Dim Sum'],
      priceRange: `${WOK_DATA.restaurant.currency}${WOK_DATA.restaurant.currency}–${WOK_DATA.restaurant.currency}${WOK_DATA.restaurant.currency}${WOK_DATA.restaurant.currency}`,
      acceptsReservations: true,
      address: {
        '@type': 'PostalAddress',
        streetAddress: WOK_DATA.restaurant.address
      },
      telephone: WOK_DATA.restaurant.phone,
      openingHoursSpecification: hoursSpecs
    };
    jsonLdEl.textContent = JSON.stringify(schema, null, 2);
  }

  // 3. Mobile Nav Drawer
  const mobileToggle = document.getElementById('nav-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileClose = document.getElementById('mobile-drawer-close');

  function openMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.inert = false;
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileToggle?.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => mobileDrawer.classList.add('is-open'));
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileDrawer.inert = true;
    mobileToggle?.setAttribute('aria-expanded', 'false');
  }

  mobileToggle?.addEventListener('click', openMobileDrawer);
  mobileClose?.addEventListener('click', closeMobileDrawer);
  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) closeMobileDrawer();
  });
  document.querySelectorAll('[data-drawer-link]').forEach((lnk) => {
    lnk.addEventListener('click', closeMobileDrawer);
  });

  // 4. Initialize Above-the-Fold Hero immediately, then hydrate below-the-fold sections
  initHero();

  requestAnimationFrame(() => {
    Promise.all([
      import('./table-builder.js'),
      import('./kitchen.js'),
      import('./dining.js'),
      import('./cocktails.js'),
      import('./offers.js'),
      import('./menu-book.js'),
      import('./fire-steam.js'),
      import('./bar-nights.js'),
      import('./venue-explorer.js'),
      import('./booking.js')
    ]).then(([
      { initTableBuilder },
      { initKitchen },
      { initDining },
      { initCocktails },
      { initOffers },
      { initMenuBook },
      { initFireSteam },
      { initBarNights },
      { initVenueExplorer },
      { initBooking }
    ]) => {
      initTableBuilder();
      initKitchen();
      initDining();
      initCocktails();
      initOffers();
      initMenuBook();
      initFireSteam();
      initBarNights();
      initVenueExplorer(closeMobileDrawer);
      initBooking();
      U.initLazyVideos();
      requestAnimationFrame(() => U.measureRects());
    });
  });

  // 5. Policy Info Toggle in Footer
  const policyToggle = document.getElementById('footer-policy-toggle');
  const policyBox = document.getElementById('footer-policy-box');
  policyToggle?.addEventListener('click', () => {
    const open = policyBox.hidden;
    policyBox.hidden = !open;
    policyToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // 6. Floating Nav Progress Underline + Active Nav Highlight
  const progressBar = document.getElementById('nav-progress-bar');
  const navLinks = Array.from(document.querySelectorAll('.nav-links__link'));
  const navSections = Array.from(document.querySelectorAll('section[data-nav]')).map((el) => ({
    navKey: el.dataset.nav,
    rec: U.trackRect(el)
  }));

  let lastActiveNav = 'hero';
  let lastProgress = -1;
  requestAnimationFrame(() => U.measureRects());

  U.Scheduler.register('nav-chrome', {
    always: true,
    fn: ({ scrollY, vh, scrollDirty }) => {
      if (!scrollDirty) return false;

      const docMax = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = U.clamp(scrollY / docMax, 0, 1);
      if (progressBar && Math.abs(progress - lastProgress) > 0.002) {
        progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
        lastProgress = progress;
      }

      const pivot = scrollY + vh * 0.35;
      let currentNav = 'hero';
      for (let i = 0; i < navSections.length; i++) {
        if (pivot >= navSections[i].rec.top) {
          currentNav = navSections[i].navKey;
        }
      }
      if (currentNav !== lastActiveNav) {
        lastActiveNav = currentNav;
        navLinks.forEach((lnk) => {
          lnk.classList.toggle('is-active', lnk.dataset.section === currentNav);
        });
      }
      return false;
    }
  });
});
