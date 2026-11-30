/**
 * ============================================================================
 * SECTION 14 — THE MENU BOOK (3D SCROLL PAGE TURNS + ACCESSIBLE LIST) (js/menu-book.js)
 * ============================================================================
 */
import { WOK_DATA } from './data.js';
import * as U from './utils.js';
import { addDishToOrder, getState } from './state.js';

export function initMenuBook() {
  const section = document.getElementById('menu-book');
  const shell = document.getElementById('book-shell');
  const spread = document.getElementById('book-spread');
  const chipsHost = document.getElementById('book-chips');
  const prevBtn = document.getElementById('book-prev-btn');
  const nextBtn = document.getElementById('book-next-btn');

  const listToggleBtn = document.getElementById('accessible-menu-toggle');
  const listPanel = document.getElementById('accessible-menu-panel');

  if (!section || !shell || !spread || !chipsHost) return;

  const chapters = WOK_DATA.menuBook.chapters;
  const pages = chapters.length;
  const sectionRec = U.trackRect(section);
  const appState = getState();

  function resolveChapterItems(ch) {
    if (Array.isArray(ch.dishIds)) {
      return ch.dishIds
        .map((id) => WOK_DATA.dishes[id])
        .filter(Boolean)
        .map((d) => ({
          dishId: d.id,
          name: d.name,
          desc: d.menuDesc || d.shortDesc,
          price: d.price,
          veg: d.veg
        }));
    }
    return ch.customItems || [];
  }

  function buildCoverHTML() {
    const cov = WOK_DATA.menuBook.cover;
    return `
      <div class="book-cover">
        <div class="book-cover__frame">
          <span class="book-cover__sub">${U.escapeHtml(cov.edition)}</span>
          <div class="book-cover__crest">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <circle cx="32" cy="34" r="22" stroke="#F7B500" stroke-width="2.5"/>
              <path d="M22 33C24 25 31 19 32 14C36 19 41 25 39 33C42 30 44 27 44 24C46 32 42 42 32 43C22 43 19 37 22 33Z" fill="#E8491D"/>
              <path d="M27 34C28 30 31 26 32 23C34 27 36 30 34.5 35C33.5 38 28.5 38.5 27 34Z" fill="#F7B500"/>
              <path d="M40 24L56 12" stroke="#F7B500" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
          </div>
          <div>
            <div class="book-cover__title">${U.escapeHtml(cov.title)}</div>
            <div class="book-cover__sub">${U.escapeHtml(cov.subtitle)}</div>
          </div>
          <div class="book-cover__chinese">${U.escapeHtml(cov.chinese)}</div>
        </div>
      </div>
    `;
  }

  function buildLeftPageHTML(ch, spreadIndex) {
    const pageNum = String(spreadIndex * 2 + 2).padStart(2, '0');
    const tocRows = spreadIndex === 0
      ? `<div class="book-toc">
          ${chapters.slice(0, 5).map((c, idx) => `
            <div class="book-toc__row">
              <span class="book-toc__zh">${U.escapeHtml(c.chinese)}</span>
              <span class="book-toc__name">${U.escapeHtml(c.chipLabel)}</span>
              <span class="book-toc__dots"></span>
              <span class="book-toc__num">${String(idx * 2 + 3).padStart(2, '0')}</span>
            </div>
          `).join('')}
        </div>`
      : '';

    const headingParts = ch.leftHeading.split(' ');
    const lastWord = headingParts.pop();
    const headHtml = `${U.escapeHtml(headingParts.join(' '))} <span>${U.escapeHtml(lastWord)}</span>`;

    return `
      <div class="book-page-pad">
        <div class="book-left__photo">
          <img src="${ch.leftPhoto}" srcset="${ch.leftPhoto.replace('.webp', '-sm.webp')} 420w, ${ch.leftPhoto} 900w" sizes="420px" alt="${U.escapeHtml(ch.title)}" width="520" height="240" loading="lazy" decoding="async" />
        </div>
        <div class="book-left__chinese">${U.escapeHtml(ch.leftChinese)}</div>
        <h3 class="book-left__heading">${headHtml}</h3>
        <p class="book-left__body">${U.escapeHtml(ch.leftBody)}</p>
        ${tocRows}
        <div class="book-page-num">${pageNum}</div>
      </div>
    `;
  }

  function buildRightPageHTML(ch, spreadIndex) {
    const items = resolveChapterItems(ch);
    const pageNum = String(spreadIndex * 2 + 3).padStart(2, '0');
    return `
      <div class="book-page-pad">
        <div class="book-right__top">
          <div class="book-right__title-wrap">
            <span class="book-right__zh">${U.escapeHtml(ch.chinese)}</span>
            <div>
              <div class="book-right__kicker">${U.escapeHtml(ch.chapterNum)}</div>
              <h3 class="book-right__title">${U.escapeHtml(ch.title)}</h3>
            </div>
          </div>
          <span class="book-seal" aria-hidden="true">${U.escapeHtml(ch.seal)}</span>
        </div>
        <p class="book-right__tagline">${U.escapeHtml(ch.tagline)}</p>
        <div class="book-items">
          ${items.map((item) => `
            <div class="book-item">
              <div class="book-item__top">
                <span class="diet-dot ${item.veg ? 'diet-dot--veg' : 'diet-dot--nonveg'}" role="img" aria-label="${item.veg ? 'Vegetarian' : 'Non-vegetarian'}"></span>
                <span class="book-item__name">${U.escapeHtml(item.name)}</span>
                <span class="book-item__dots" aria-hidden="true"></span>
                <span class="book-item__price">${U.formatINR(item.price)}</span>
                ${item.dishId ? `<button type="button" class="book-item__add" data-book-add="${item.dishId}" aria-label="Add ${U.escapeHtml(item.name)} to my table">+</button>` : ''}
              </div>
              <p class="book-item__desc">${U.escapeHtml(item.desc)}</p>
            </div>
          `).join('')}
        </div>
        <div class="book-legend">
          <span class="book-legend__marks">
            <span><i class="diet-dot diet-dot--veg"></i> Veg</span>
            <span><i class="diet-dot diet-dot--nonveg"></i> Non-veg · ₹, taxes extra</span>
          </span>
          <span>${pageNum}</span>
        </div>
      </div>
    `;
  }

  const leaves = [];
  for (let i = 0; i < pages; i++) {
    const leaf = document.createElement('div');
    leaf.className = 'book-leaf';

    const frontFace = document.createElement('div');
    frontFace.className = 'book-face book-face--front';
    frontFace.innerHTML = (i === 0 ? buildCoverHTML() : buildRightPageHTML(chapters[i - 1], i - 1)) +
      '<div class="book-face__shade"></div>';

    const backFace = document.createElement('div');
    backFace.className = 'book-face book-face--back';
    backFace.innerHTML = buildLeftPageHTML(chapters[i], i) + '<div class="book-face__shade"></div>';

    leaf.appendChild(frontFace);
    leaf.appendChild(backFace);
    spread.appendChild(leaf);
    leaves.push({
      el: leaf,
      front: frontFace,
      back: backFace,
      frontShade: frontFace.querySelector('.book-face__shade'),
      backShade: backFace.querySelector('.book-face__shade'),
      t: 0
    });
  }

  const lastRightFace = document.createElement('div');
  lastRightFace.className = 'book-face book-face--front';
  lastRightFace.style.width = '50%';
  lastRightFace.style.left = '50%';
  lastRightFace.innerHTML = buildRightPageHTML(chapters[pages - 1], pages - 1);
  spread.insertBefore(lastRightFace, spread.querySelector('.book-spine-shadow'));

  const mobileCards = [];
  const coverMobile = document.createElement('div');
  coverMobile.className = 'book-leaf is-mobile-active';
  coverMobile.innerHTML = `<div class="book-face book-face--front">${buildCoverHTML()}</div>`;
  spread.appendChild(coverMobile);
  mobileCards.push(coverMobile);

  chapters.forEach((ch, idx) => {
    const card = document.createElement('div');
    card.className = 'book-leaf';
    card.innerHTML = `<div class="book-face book-face--front">${buildRightPageHTML(ch, idx)}</div>`;
    spread.appendChild(card);
    mobileCards.push(card);
  });

  // Wire discreet "+" quick-add buttons inside the Menu Book
  spread.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-book-add]');
    if (!addBtn) return;
    const id = addBtn.dataset.bookAdd;
    addDishToOrder(id, 1);
    addBtn.classList.add('is-added');
    addBtn.textContent = '✓';
    U.announce(`Added ${WOK_DATA.dishes[id]?.name || 'dish'} to your table.`);
    setTimeout(() => {
      addBtn.classList.remove('is-added');
      addBtn.textContent = '+';
    }, 900);
  });

  // Populate accessible full menu list alternative (zero animation dependency)
  if (listPanel) {
    listPanel.innerHTML = `
      <div class="accessible-menu-grid">
        ${chapters.map((ch) => `
          <section class="accessible-menu-chap">
            <h3 class="accessible-menu-chap__title">${U.escapeHtml(ch.title)} <span>${U.escapeHtml(ch.chinese)}</span></h3>
            <p class="accessible-menu-chap__sub">${U.escapeHtml(ch.tagline)}</p>
            <ul class="accessible-menu-list">
              ${resolveChapterItems(ch).map((it) => `
                <li class="accessible-menu-list__row">
                  <div>
                    <span class="diet-dot ${it.veg ? 'diet-dot--veg' : 'diet-dot--nonveg'}" role="img" aria-label="${it.veg ? 'Vegetarian' : 'Non-vegetarian'}"></span>
                    <strong>${U.escapeHtml(it.name)}</strong>
                    <span class="accessible-menu-list__desc">${U.escapeHtml(it.desc)}</span>
                  </div>
                  <span class="accessible-menu-list__price">${U.formatINR(it.price)}</span>
                </li>
              `).join('')}
            </ul>
          </section>
        `).join('')}
      </div>
    `;
  }

  listToggleBtn?.addEventListener('click', () => {
    const open = !listPanel.classList.contains('is-open');
    listPanel.classList.toggle('is-open', open);
    listPanel.hidden = !open;
    listToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    listToggleBtn.textContent = open ? 'HIDE FULL TEXT MENU' : 'VIEW FULL TEXT MENU';
    U.measureRects();
  });

  const chipLabels = [{ id: 'cover', label: 'COVER' }].concat(
    chapters.map((c) => ({ id: c.id, label: c.chipLabel }))
  );
  const chipBtns = [];
  let activeChapterIdx = 0;

  chipLabels.forEach((chip, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `book-chip${idx === 0 ? ' is-active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.textContent = chip.label;
    btn.addEventListener('click', () => jumpToSpread(idx));
    chipsHost.appendChild(btn);
    chipBtns.push(btn);
  });

  function setActiveChip(idx) {
    if (idx === activeChapterIdx && chipBtns[idx]?.classList.contains('is-active')) return;
    activeChapterIdx = idx;
    appState.menuChapterIndex = idx;
    chipBtns.forEach((b, i) => {
      b.classList.toggle('is-active', i === idx);
      b.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });
    if (U.getViewport().vw <= 860) {
      mobileCards.forEach((mc, i) => mc.classList.toggle('is-mobile-active', i === idx));
    }
  }

  function jumpToSpread(idx) {
    const clamped = U.clamp(idx, 0, pages);
    if (U.getViewport().vw <= 860 || U.prefersReducedMotion()) {
      setActiveChip(clamped);
      if (U.prefersReducedMotion() && U.getViewport().vw > 860) {
        p = clamped;
        renderBook(p);
      }
      return;
    }
    const { vh } = U.getViewport();
    const scrollable = Math.max(1, sectionRec.height - vh);
    const targetScroll = sectionRec.top + (clamped / pages) * scrollable;
    window.scrollTo({ top: Math.round(targetScroll), behavior: 'smooth' });
  }

  prevBtn.addEventListener('click', () => jumpToSpread(activeChapterIdx - 1));
  nextBtn.addEventListener('click', () => jumpToSpread(activeChapterIdx + 1));

  section.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') jumpToSpread(activeChapterIdx - 1);
    if (e.key === 'ArrowRight') jumpToSpread(activeChapterIdx + 1);
  });

  let p = 0;
  let lastRenderedP = -1;

  function easeInOut(x) {
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  }

  function renderBook(progress) {
    const shellW = shell.offsetWidth || 880;
    const coverOpenT = easeInOut(U.clamp((progress - 0.1) / 0.8, 0, 1));
    const shiftX = Math.round(-shellW * 0.25 * (1 - coverOpenT));
    shell.style.transform = `translate3d(${shiftX}px, 0, 0)`;
    spread.classList.toggle('is-open', progress > 0.12);

    let topRightIdx = -1;
    let topLeftIdx = -1;

    for (let i = 0; i < leaves.length; i++) {
      const t = easeInOut(U.clamp((progress - i - 0.1) / 0.8, 0, 1));
      leaves[i].t = t;
      if (t <= 0.001 && topRightIdx === -1) topRightIdx = i;
      if (t >= 0.999) topLeftIdx = i;
    }

    for (let i = 0; i < leaves.length; i++) {
      const lf = leaves[i];
      const t = lf.t;

      if (t <= 0.001) {
        const isTop = i === topRightIdx;
        lf.el.classList.toggle('is-visible', isTop);
        lf.el.classList.remove('is-turning');
        if (isTop) {
          lf.el.style.left = '';
          lf.el.style.right = '0';
          lf.el.style.zIndex = String(pages + 2);
          lf.el.style.transform = 'none';
          lf.front.style.display = '';
          lf.back.style.display = 'none';
          lf.frontShade.style.setProperty('--shade', '0');
        }
      } else if (t >= 0.999) {
        const isTop = i === topLeftIdx;
        lf.el.classList.toggle('is-visible', isTop);
        lf.el.classList.remove('is-turning');
        if (isTop) {
          lf.el.style.right = '';
          lf.el.style.left = '0';
          lf.el.style.zIndex = String(pages + 2);
          lf.el.style.transform = 'none';
          lf.front.style.display = 'none';
          lf.back.style.display = '';
          lf.back.style.transform = 'none';
          lf.backShade.style.setProperty('--shade', '0');
        }
      } else {
        lf.el.classList.add('is-visible', 'is-turning');
        lf.el.style.left = '';
        lf.el.style.right = '0';
        lf.el.style.zIndex = String(pages + 10 + (t < 0.5 ? pages - i : i));
        lf.front.style.display = '';
        lf.back.style.display = '';
        lf.back.style.transform = 'rotateY(180deg)';
        const lift = Math.sin(Math.PI * t) * 26;
        const deg = -180 * t;
        lf.el.style.transform = `perspective(2200px) translateZ(${lift.toFixed(1)}px) rotateY(${deg.toFixed(2)}deg)`;
        lf.frontShade.style.setProperty('--shade', (Math.sin(Math.PI * t) * 0.18).toFixed(3));
        lf.backShade.style.setProperty('--shade', (Math.sin(Math.PI * t) * 0.18).toFixed(3));
      }
    }

    lastRightFace.style.visibility = progress > pages - 0.92 ? 'visible' : 'hidden';
    setActiveChip(U.clamp(Math.round(progress), 0, pages));
  }

  function layoutBook() {
    const { vw, vh } = U.getViewport();
    if (vw <= 860) {
      section.style.height = '';
      mobileCards.forEach((mc, i) => mc.classList.toggle('is-mobile-active', i === activeChapterIdx));
      for (let i = 0; i < leaves.length; i++) leaves[i].el.style.display = 'none';
      lastRightFace.style.display = 'none';
      return;
    }
    mobileCards.forEach((mc) => { mc.style.display = 'none'; });
    for (let i = 0; i < leaves.length; i++) leaves[i].el.style.display = '';
    lastRightFace.style.display = '';
    section.style.height = `${Math.round(vh * (1 + pages * 0.8))}px`;
    U.measureRects();
    renderBook(p);
  }

  U.Scheduler.register('menu-book', {
    el: section,
    fn: ({ scrollY, vh, vw, scrollDirty }) => {
      if (vw <= 860) return false;
      const scrollable = Math.max(1, sectionRec.height - vh);
      const target = U.clamp((scrollY - sectionRec.top) / scrollable, 0, 1) * pages;
      const diff = target - p;

      if (Math.abs(diff) < 0.001 && Math.abs(p - lastRenderedP) < 0.001 && !scrollDirty) {
        return false;
      }

      p += diff * (U.prefersReducedMotion() ? 1 : 0.09);
      if (Math.abs(target - p) < 0.001) p = target;
      renderBook(p);
      lastRenderedP = p;
      return Math.abs(target - p) >= 0.001;
    }
  });

  U.onResize(layoutBook);
  layoutBook();
}
