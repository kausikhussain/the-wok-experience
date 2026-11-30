/**
 * ============================================================================
 * SECTION 18 — RESERVATIONS & LIVE TICKET (js/booking.js)
 * ============================================================================
 */
import { WOK_DATA } from './data.js';
import * as U from './utils.js';
import { getState, getOrderSummary, clearOrder, setSelectedZone, subscribe } from './state.js';
import { isLiveBackendConfigured, submitReservation } from './booking-service.js';

export function initBooking() {
  const datesHost = document.getElementById('booking-dates');
  const timesHost = document.getElementById('booking-times');
  const zonesHost = document.getElementById('booking-zones');
  const zonePhoto = document.getElementById('booking-zone-photo');

  const guestsDec = document.getElementById('guests-dec');
  const guestsInc = document.getElementById('guests-inc');
  const guestsValEl = document.getElementById('guests-val');

  const nameInput = document.getElementById('booking-name');
  const phoneInput = document.getElementById('booking-phone');
  const requestsInput = document.getElementById('booking-requests');
  const nameErr = document.getElementById('error-name');
  const phoneErr = document.getElementById('error-phone');

  const form = document.getElementById('booking-form');
  const submitBtn = document.getElementById('booking-submit-btn');
  const liveTicket = document.getElementById('booking-live-ticket');
  const ticketStampEl = document.getElementById('booking-stamp');
  const confirmMsg = document.getElementById('booking-confirm-msg');
  const modeNote = document.getElementById('booking-mode-note');

  const ticketDate = document.getElementById('ticket-view-date');
  const ticketTime = document.getElementById('ticket-view-time');
  const ticketGuests = document.getElementById('ticket-view-guests');
  const ticketZone = document.getElementById('ticket-view-zone');
  const ticketPreorder = document.getElementById('ticket-view-preorder');

  const preorderBanner = document.getElementById('booking-preorder-banner');
  const preorderText = document.getElementById('booking-preorder-text');
  const preorderClear = document.getElementById('booking-preorder-clear');

  if (!datesHost || !timesHost || !zonesHost || !form) return;

  if (modeNote) {
    modeNote.textContent = isLiveBackendConfigured()
      ? 'Opening times shown below · Live request submission'
      : 'Demo Reservation Mode · Shows opening hours only (no live table inventory connected)';
  }

  // Build upcoming days in restaurant's configured timezone (`Asia/Kolkata`)
  const days = [];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const tzClock = U.getLocalZonedClock(WOK_DATA.restaurant.timezone);
  const [y0, m0, d0] = tzClock.isoDate.split('-').map(Number);
  const baseDate = new Date(y0, m0 - 1, d0);
  const advanceDays = WOK_DATA.bookingConfig?.advanceDays || 10;

  for (let offset = 0; offset < advanceDays; offset++) {
    const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + offset);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const rule = WOK_DATA.restaurant.openingHours[d.getDay()];
    const closureReason = WOK_DATA.restaurant.specialClosures?.[iso];
    const isClosed = Boolean(rule.closed || closureReason);

    days.push({
      iso,
      dayShort: offset === 0 ? 'TODAY' : rule.short,
      dateNum: d.getDate(),
      label: offset === 0 ? `Today, ${d.getDate()} ${monthNames[d.getMonth()]}` : `${rule.short} · ${d.getDate()} ${monthNames[d.getMonth()]}`,
      closed: isClosed,
      closureReason: closureReason || null,
      slots: isClosed ? [] : (rule.slots || [])
    });
  }

  const appState = getState();
  const firstOpenDay = days.find((d) => !d.closed) || days[0];
  let selectedDateIso = firstOpenDay.iso;
  let selectedTime = firstOpenDay.slots[0] || '19:30';
  let guests = 2;
  let userPickedZone = false;

  function getSelectedDayObj() {
    return days.find((d) => d.iso === selectedDateIso) || firstOpenDay;
  }

  function getSelectedZoneObj() {
    return WOK_DATA.seatZones.find((z) => z.id === appState.selectedZoneId) || WOK_DATA.seatZones[0];
  }

  function updateTicket() {
    const dayObj = getSelectedDayObj();
    const zoneObj = getSelectedZoneObj();
    const summary = getOrderSummary();

    ticketDate.textContent = dayObj.label;
    ticketTime.textContent = selectedTime;
    ticketGuests.textContent = `${guests} ${guests === 1 ? 'Guest' : 'Guests'}`;
    ticketZone.textContent = zoneObj.name;

    if (summary.itemCount > 0) {
      const names = summary.lines
        .slice(0, 3)
        .map((l) => `${l.qty > 1 ? l.qty + '× ' : ''}${l.dish.name}`)
        .join(', ');
      const more = summary.lines.length > 3 ? ` +${summary.lines.length - 3} more` : '';
      const text = `Pre-order · ${U.formatINR(summary.total)} · ${names}${more}`;
      preorderText.textContent = text;
      preorderBanner.classList.add('is-visible');
      ticketPreorder.textContent = text;
      ticketPreorder.style.display = 'block';
    } else {
      preorderBanner.classList.remove('is-visible');
      ticketPreorder.style.display = 'none';
    }
  }

  function renderDates() {
    datesHost.innerHTML = '';
    days.forEach((d) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `date-chip${d.iso === selectedDateIso ? ' is-selected' : ''}`;
      btn.disabled = d.closed;
      if (d.closureReason) btn.title = d.closureReason;
      btn.setAttribute('aria-pressed', d.iso === selectedDateIso ? 'true' : 'false');
      btn.innerHTML = `
        <span class="date-chip__day">${d.closed ? 'CLOSED' : d.dayShort}</span>
        <span class="date-chip__num">${d.dateNum}</span>
      `;
      if (!d.closed) {
        btn.addEventListener('click', () => {
          selectedDateIso = d.iso;
          if (!d.slots.includes(selectedTime)) {
            selectedTime = d.slots[0] || '19:30';
          }
          liveTicket.classList.remove('is-stamped');
          confirmMsg.classList.remove('is-visible');
          renderDates();
          renderTimes();
          updateTicket();
        });
      }
      datesHost.appendChild(btn);
    });
  }

  function renderTimes() {
    const dayObj = getSelectedDayObj();
    timesHost.innerHTML = '';
    dayObj.slots.forEach((slot) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `time-chip${slot === selectedTime ? ' is-selected' : ''}`;
      btn.textContent = slot;
      btn.setAttribute('aria-pressed', slot === selectedTime ? 'true' : 'false');
      btn.addEventListener('click', () => {
        selectedTime = slot;
        liveTicket.classList.remove('is-stamped');
        renderTimes();
        updateTicket();
      });
      timesHost.appendChild(btn);
    });
  }

  function renderZones() {
    zonesHost.innerHTML = '';
    WOK_DATA.seatZones.forEach((z) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `zone-chip${z.id === appState.selectedZoneId ? ' is-selected' : ''}`;
      btn.setAttribute('aria-pressed', z.id === appState.selectedZoneId ? 'true' : 'false');
      btn.innerHTML = `
        <img src="${z.img}" srcset="${z.img.replace('.webp', '-sm.webp')} 420w, ${z.img} 900w" sizes="(max-width: 960px) 44vw, 180px" alt="${U.escapeHtml(z.name)}" width="240" height="124" loading="lazy" decoding="async" />
        <span class="zone-chip__name">${U.escapeHtml(z.name)}</span>
      `;
      btn.addEventListener('click', () => {
        userPickedZone = true;
        liveTicket.classList.remove('is-stamped');
        setSelectedZone(z.id);
      });
      zonesHost.appendChild(btn);
    });
  }

  subscribe('zone', () => {
    const z = getSelectedZoneObj();
    if (zonePhoto && z) {
      zonePhoto.src = z.img;
      zonePhoto.alt = `${z.name} seating area`;
    }
    renderZones();
    updateTicket();
  });

  subscribe('order', updateTicket);

  let rotateIdx = 0;
  let rotateTimer = 0;
  const bookingSection = document.getElementById('booking');
  if (bookingSection && !U.prefersReducedMotion()) {
    const rotObs = new IntersectionObserver((entries) => {
      const visible = entries.some((e) => e.isIntersecting);
      if (visible && !userPickedZone && !rotateTimer) {
        rotateTimer = setInterval(() => {
          if (userPickedZone || U.prefersReducedMotion()) {
            clearInterval(rotateTimer);
            rotateTimer = 0;
            return;
          }
          rotateIdx = (rotateIdx + 1) % WOK_DATA.seatZones.length;
          const z = WOK_DATA.seatZones[rotateIdx];
          if (zonePhoto && z) {
            zonePhoto.src = z.img;
            zonePhoto.alt = `${z.name} seating area`;
          }
        }, 4500);
      } else if (!visible && rotateTimer) {
        clearInterval(rotateTimer);
        rotateTimer = 0;
      }
    }, { rootMargin: '200px 0px' });
    rotObs.observe(bookingSection);
  }

  const maxGuests = WOK_DATA.bookingConfig?.maxGuests || 20;
  guestsDec.addEventListener('click', () => {
    guests = Math.max(1, guests - 1);
    guestsValEl.textContent = String(guests);
    liveTicket.classList.remove('is-stamped');
    updateTicket();
  });

  guestsInc.addEventListener('click', () => {
    guests = Math.min(maxGuests, guests + 1);
    guestsValEl.textContent = String(guests);
    liveTicket.classList.remove('is-stamped');
    updateTicket();
  });

  preorderClear.addEventListener('click', () => {
    clearOrder();
    U.announce('Pre-order removed from booking.');
  });

  function clearFieldErrors() {
    nameErr.textContent = '';
    phoneErr.textContent = '';
    nameInput.classList.remove('is-invalid');
    phoneInput.classList.remove('is-invalid');
  }

  nameInput.addEventListener('input', clearFieldErrors);
  phoneInput.addEventListener('input', clearFieldErrors);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearFieldErrors();
    confirmMsg.classList.remove('is-visible', 'is-error');

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const digits = phone.replace(/\D/g, '');
    let valid = true;

    if (name.length < 2) {
      nameErr.textContent = 'Please enter your name.';
      nameInput.classList.add('is-invalid');
      nameInput.focus();
      valid = false;
    }

    if (digits.length < 8 || digits.length > 15) {
      phoneErr.textContent = 'Please enter a valid international phone number (8–15 digits).';
      phoneInput.classList.add('is-invalid');
      if (valid) phoneInput.focus();
      valid = false;
    }

    if (!valid) return;

    const dayObj = getSelectedDayObj();
    const zoneObj = getSelectedZoneObj();
    const summary = getOrderSummary();

    const prevBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'SUBMITTING…';

    const result = await submitReservation({
      dateIso: dayObj.iso,
      time: selectedTime,
      guests,
      zoneId: zoneObj.id,
      guestName: name,
      phone,
      specialRequests: requestsInput ? requestsInput.value.trim() : '',
      preOrder: summary.lines.map((l) => ({ id: l.id, qty: l.qty })),
      estimatedTotalInr: summary.total
    });

    submitBtn.disabled = false;
    submitBtn.textContent = prevBtnText;

    if (!result.ok) {
      confirmMsg.classList.add('is-visible', 'is-error');
      confirmMsg.textContent = result.error || 'Could not submit reservation request.';
      return;
    }

    if (ticketStampEl) {
      ticketStampEl.textContent = result.mode === 'live' ? 'REQUESTED' : 'DEMO PREVIEW';
    }
    liveTicket.classList.add('is-stamped');

    const preStr = summary.itemCount > 0
      ? ` Pre-order summary (${U.formatINR(summary.total)}) attached.`
      : '';
    confirmMsg.classList.add('is-visible');
    confirmMsg.textContent = `${result.mode === 'live' ? 'Request received' : 'Demo preview'}: ${name} (${guests} ${guests === 1 ? 'guest' : 'guests'}) · ${dayObj.label} at ${selectedTime} · ${zoneObj.name}.${preStr} ${result.message}`;
  });

  renderDates();
  renderTimes();
  renderZones();
  updateTicket();
}
