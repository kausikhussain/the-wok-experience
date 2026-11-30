/**
 * ============================================================================
 * SECTION 08 — HERO: THE ROTATING TABLE & DISH SPOTLIGHT (js/hero.js)
 * ============================================================================
 */
import { WOK_DATA } from './data.js';
import * as U from './utils.js';
import { addDishToOrder, setSelectedDishIndex } from './state.js';

export function initHero() {
  const dishIds = WOK_DATA.signatureDishIds;
  const total = dishIds.length;
  const stepDeg = 360 / total;

  const heroSection = document.getElementById('hero');
  const tableAnchor = document.getElementById('hero-table-anchor');
  const tableDisc = document.getElementById('hero-table-disc');
  const ringHost = document.getElementById('hero-dishes-ring');
  const haloEl = document.getElementById('hero-active-halo');

  const numEl = document.getElementById('hero-num');
  const chapterEl = document.getElementById('hero-chapter');
  const copySwap = document.getElementById('hero-copy-swap');
  const titleEl = document.getElementById('hero-title');
  const descEl = document.getElementById('hero-desc');
  const dietEl = document.getElementById('hero-diet');
  const priceEl = document.getElementById('hero-price');
  const segmentsHost = document.getElementById('hero-segments');
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');
  const viewBtn = document.getElementById('hero-view-btn');

  const openPill = document.getElementById('hero-open-pill');
  const openText = document.getElementById('hero-open-text');

  const inspectModal = document.getElementById('dish-inspect');
  const inspectClose = document.getElementById('inspect-close');
  const inspectDone = document.getElementById('inspect-done-btn');
  const inspectAdd = document.getElementById('inspect-add-btn');
  const inspectPlate = document.getElementById('inspect-plate');
  const inspectProps = document.getElementById('inspect-props');
  const inspectChapter = document.getElementById('inspect-chapter');
  const inspectTitle = document.getElementById('inspect-title');
  const inspectDesc = document.getElementById('inspect-desc');
  const inspectNotes = document.getElementById('inspect-notes');
  const inspectAllergens = document.getElementById('inspect-allergens');
  const inspectPrice = document.getElementById('inspect-price');

  if (!tableDisc || !ringHost || !heroSection) return;

  let currentIndex = 2;
  let currentAngle = 0;
  let targetAngle = 0;
  let dragging = false;
  let dragStartAngle = 0;
  let dragBaseAngle = 0;
  let velocityDeg = 0;
  let lastPointerTime = 0;
  let lastPointerAngle = 0;
  let movedDuringPointer = false;
  let animActive = false;
  let lastFocusBeforeInspect = null;

  const dishSlots = [];
  const dishBtns = [];
  const segButtons = [];

  function getAnchorAngle() {
    return U.getViewport().vw <= 960 ? -90 : 190;
  }

  function positionRingItems() {
    const anchorAngle = getAnchorAngle();
    const ringRadiusPct = 34.5;

    for (let i = 0; i < total; i++) {
      const thetaDeg = anchorAngle + i * stepDeg;
      const rad = (thetaDeg * Math.PI) / 180;
      const leftPct = 50 + Math.cos(rad) * ringRadiusPct;
      const topPct = 50 + Math.sin(rad) * ringRadiusPct;
      const slot = dishSlots[i];
      slot.style.left = leftPct.toFixed(3) + '%';
      slot.style.top = topPct.toFixed(3) + '%';
    }

    const anchorRad = (anchorAngle * Math.PI) / 180;
    haloEl.style.left = (50 + Math.cos(anchorRad) * ringRadiusPct).toFixed(3) + '%';
    haloEl.style.top = (50 + Math.sin(anchorRad) * ringRadiusPct).toFixed(3) + '%';
  }

  dishIds.forEach((id, i) => {
    const dish = WOK_DATA.dishes[id];
    const slot = document.createElement('div');
    slot.className = 'hero__dish-slot';
    slot.style.transform = 'translate(-50%, -50%)';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hero__dish-btn';
    btn.setAttribute('aria-label', `${dish.name} — ${U.formatINR(dish.price)}. Select or inspect.`);

    const img = document.createElement('img');
    img.className = 'hero__dish-img';
    img.src = dish.imgSmall;
    img.alt = dish.name;
    img.width = 480;
    img.height = 480;
    img.decoding = 'async';
    img.fetchPriority = i === currentIndex ? 'high' : 'low';
    if (i === currentIndex && U.getViewport().vw > 760) {
      U.upgradeDishImage(img, dish.imgLarge);
    } else if (U.getViewport().vw > 760) {
      img.dataset.largeSrc = dish.imgLarge;
    }

    btn.appendChild(img);
    btn.addEventListener('click', () => {
      if (movedDuringPointer) return;
      if (i === currentIndex) {
        openInspect(currentIndex);
      } else {
        goTo(i);
      }
    });

    slot.appendChild(btn);
    ringHost.appendChild(slot);
    dishSlots.push(slot);
    dishBtns.push(btn);

    const seg = document.createElement('button');
    seg.type = 'button';
    seg.className = 'hero__seg';
    seg.setAttribute('role', 'tab');
    seg.setAttribute('aria-label', `Dish ${i + 1}: ${dish.name}`);
    seg.addEventListener('click', () => goTo(i));
    segmentsHost.appendChild(seg);
    segButtons.push(seg);
  });

  function renderText(index, animate) {
    const dish = WOK_DATA.dishes[dishIds[index]];
    numEl.textContent = String(index + 1).padStart(2, '0');
    chapterEl.textContent = dish.chapterLabel;

    const applyCopy = () => {
      titleEl.innerHTML =
        `<span class="hero__title-line1">${U.escapeHtml(dish.titleLines[0])}</span>` +
        `<span class="hero__title-line2">${U.escapeHtml(dish.titleLines[1] || '')}</span>`;
      descEl.textContent = dish.shortDesc;
      priceEl.textContent = U.formatINR(dish.price);
      dietEl.className = `diet-dot ${dish.veg ? 'diet-dot--veg' : 'diet-dot--nonveg'}`;
      dietEl.setAttribute('aria-label', dish.veg ? 'Vegetarian' : 'Non-vegetarian');
    };

    if (animate && !U.prefersReducedMotion()) {
      copySwap.classList.add('is-swapping');
      setTimeout(() => {
        applyCopy();
        copySwap.classList.remove('is-swapping');
      }, 115);
    } else {
      applyCopy();
    }

    dishSlots.forEach((slot, idx) => slot.classList.toggle('is-active', idx === index));
    const activeImg = dishSlots[index]?.querySelector('img');
    if (activeImg && activeImg.dataset.largeSrc) {
      U.upgradeDishImage(activeImg, activeImg.dataset.largeSrc);
    }

    segButtons.forEach((seg, idx) => {
      const active = idx === index;
      seg.classList.toggle('is-active', active);
      seg.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function applyTableTransform(angleDeg) {
    tableDisc.style.transform = `rotate(${angleDeg.toFixed(3)}deg)`;
    const counter = -angleDeg;
    for (let i = 0; i < dishBtns.length; i++) {
      dishBtns[i].style.transform = `rotate(${counter.toFixed(3)}deg)${i === currentIndex && !dragging ? ' scale(1.09)' : ''}`;
    }
  }

  function goTo(idx, snapInstant = false) {
    const wrapped = ((idx % total) + total) % total;
    const prev = currentIndex;
    currentIndex = wrapped;
    setSelectedDishIndex(wrapped);

    const desiredMod = -wrapped * stepDeg;
    const delta = ((desiredMod - targetAngle) % 360 + 540) % 360 - 180;
    targetAngle += delta;

    if (snapInstant || U.prefersReducedMotion()) {
      currentAngle = targetAngle;
      applyTableTransform(currentAngle);
    } else {
      animActive = true;
      U.Scheduler.wake();
    }

    renderText(currentIndex, prev !== currentIndex);
  }

  function getPointerAngle(e) {
    const rect = tableDisc.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    return (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;
  }

  tableAnchor.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragging = true;
    movedDuringPointer = false;
    tableAnchor.classList.add('is-dragging');
    dragStartAngle = getPointerAngle(e);
    dragBaseAngle = currentAngle;
    lastPointerAngle = dragStartAngle;
    lastPointerTime = performance.now();
    velocityDeg = 0;
    tableAnchor.setPointerCapture?.(e.pointerId);
  });

  tableAnchor.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const nowAngle = getPointerAngle(e);
    const delta = ((nowAngle - dragStartAngle + 540) % 360) - 180;
    if (Math.abs(delta) > 2.5) movedDuringPointer = true;

    const now = performance.now();
    const stepDelta = ((nowAngle - lastPointerAngle + 540) % 360) - 180;
    const dtMs = Math.max(now - lastPointerTime, 8);
    velocityDeg = (stepDelta / dtMs) * 16;
    lastPointerAngle = nowAngle;
    lastPointerTime = now;

    currentAngle = dragBaseAngle + delta;
    targetAngle = currentAngle;
    applyTableTransform(currentAngle);
  });

  function releaseDrag(e) {
    if (!dragging) return;
    dragging = false;
    tableAnchor.classList.remove('is-dragging');
    tableAnchor.releasePointerCapture?.(e.pointerId);

    const projected = currentAngle + U.clamp(velocityDeg * 4.2, -55, 55);
    const nearestSteps = Math.round(-projected / stepDeg);
    const nearestIndex = ((nearestSteps % total) + total) % total;
    targetAngle = -nearestSteps * stepDeg;
    currentIndex = nearestIndex;
    setSelectedDishIndex(nearestIndex);
    animActive = true;
    U.Scheduler.wake();
    renderText(currentIndex, true);

    setTimeout(() => { movedDuringPointer = false; }, 60);
  }

  tableAnchor.addEventListener('pointerup', releaseDrag);
  tableAnchor.addEventListener('pointercancel', releaseDrag);

  prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
  nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

  heroSection.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(currentIndex - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(currentIndex + 1); }
  });

  let inspectDishId = null;

  function openInspect(idx) {
    const id = dishIds[idx];
    const dish = WOK_DATA.dishes[id];
    inspectDishId = id;
    lastFocusBeforeInspect = document.activeElement;

    inspectChapter.textContent = `${dish.chapterLabel} · ${dish.veg ? 'VEGETARIAN' : 'NON-VEGETARIAN'}`;
    inspectTitle.textContent = dish.name.toUpperCase();
    inspectDesc.textContent = dish.shortDesc;
    inspectPrice.textContent = U.formatINR(dish.price);
    inspectPlate.src = dish.imgLarge;
    inspectPlate.alt = dish.name;

    inspectNotes.innerHTML = dish.tastingNotes
      .map((n, i) => `<span class="dish-inspect__note-chip" style="transition-delay:${80 + i * 55}ms">${U.escapeHtml(n)}</span>`)
      .join('');

    if (inspectAllergens) {
      const list = Array.isArray(dish.allergens) && dish.allergens.length
        ? dish.allergens.join(' · ')
        : 'Ask server for allergen details';
      inspectAllergens.textContent = `Allergens: ${list}`;
    }

    inspectProps.innerHTML = '';
    const propAngles = [-145, -45, 18, 125, 195];
    const radiusPx = U.getViewport().vw < 600 ? 132 : 178;

    dish.props.forEach((propKey, pIdx) => {
      const propMeta = WOK_DATA.propSprites[propKey];
      if (!propMeta) return;
      const img = document.createElement('img');
      img.className = 'dish-inspect__prop';
      img.src = propMeta.src;
      img.alt = propMeta.label;
      img.width = 96;
      img.height = 96;
      const ang = ((propAngles[pIdx % propAngles.length]) * Math.PI) / 180;
      const tx = Math.round(Math.cos(ang) * radiusPx);
      const ty = Math.round(Math.sin(ang) * radiusPx);
      const rot = (pIdx % 2 === 0 ? 1 : -1) * (14 + pIdx * 9);
      img.style.setProperty('--tx', `${tx}px`);
      img.style.setProperty('--ty', `${ty}px`);
      img.style.setProperty('--rot', `${rot}deg`);
      img.style.transitionDelay = `${60 + pIdx * 45}ms`;
      inspectProps.appendChild(img);
    });

    inspectModal.inert = false;
    inspectModal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => {
      inspectModal.classList.add('is-open');
      inspectClose.focus();
    });
  }

  function closeInspect() {
    inspectModal.classList.remove('is-open');
    inspectModal.setAttribute('aria-hidden', 'true');
    inspectModal.inert = true;
    if (lastFocusBeforeInspect && typeof lastFocusBeforeInspect.focus === 'function') {
      lastFocusBeforeInspect.focus();
    }
  }

  viewBtn.addEventListener('click', () => openInspect(currentIndex));
  inspectClose.addEventListener('click', closeInspect);
  inspectDone.addEventListener('click', closeInspect);
  inspectModal.addEventListener('click', (e) => {
    if (e.target === inspectModal) closeInspect();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && inspectModal.classList.contains('is-open')) closeInspect();
  });

  inspectAdd.addEventListener('click', () => {
    if (inspectDishId) {
      addDishToOrder(inspectDishId, 1);
      U.announce(`Added ${WOK_DATA.dishes[inspectDishId].name} to your table.`);
    }
    closeInspect();
    document.getElementById('table-builder')?.scrollIntoView({ behavior: 'smooth' });
  });

  function refreshOpenStatus() {
    const status = U.getOpenStatus(WOK_DATA.restaurant);
    openText.textContent = status.text;
    openPill.classList.toggle('is-closed', !status.isOpen);
  }
  refreshOpenStatus();
  setInterval(refreshOpenStatus, 60000);

  U.Scheduler.register('hero-table', {
    el: heroSection,
    fn: () => {
      if (!animActive || dragging) return false;
      const diff = targetAngle - currentAngle;
      if (Math.abs(diff) < 0.05) {
        currentAngle = targetAngle;
        applyTableTransform(currentAngle);
        animActive = false;
        return false;
      }
      currentAngle += diff * 0.14;
      applyTableTransform(currentAngle);
      return true;
    }
  });

  U.onResize(positionRingItems);
  positionRingItems();
  targetAngle = -currentIndex * stepDeg;
  currentAngle = targetAngle;
  applyTableTransform(currentAngle);
  renderText(currentIndex, false);
}
