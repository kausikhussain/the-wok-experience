/**
 * ============================================================================
 * THE WOK — SHARED UTILITIES, SINGLE rAF SCHEDULER & TIMEZONE ENGINE (js/utils.js)
 * ============================================================================
 */

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let isReducedMotion = reducedMotionQuery.matches;
document.documentElement.classList.toggle('reduced-motion', isReducedMotion);
reducedMotionQuery.addEventListener?.('change', (e) => {
  isReducedMotion = e.matches;
  document.documentElement.classList.toggle('reduced-motion', isReducedMotion);
});

export function prefersReducedMotion() {
  return isReducedMotion;
}

export function clamp(val, min, max) {
  return val < min ? min : val > max ? max : val;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function formatINR(num) {
  return '₹' + Math.round(Number(num) || 0).toLocaleString('en-IN');
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function announce(msg) {
  const region = document.getElementById('sr-live');
  if (!region) return;
  region.textContent = '';
  requestAnimationFrame(() => {
    region.textContent = msg;
  });
}

export function isSmallOrDataSaver() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData = Boolean(conn && conn.saveData);
  const smallViewport = window.innerWidth <= 820;
  return saveData || smallViewport;
}

let cachedScrollY = window.scrollY || window.pageYOffset || 0;
let cachedVH = window.innerHeight || 900;
let cachedVW = window.innerWidth || 1600;
let scrollDirty = true;

const resizeListeners = new Set();
const rectRecords = [];

export function measureRects() {
  cachedVH = window.innerHeight || 900;
  cachedVW = window.innerWidth || 1600;
  const sy = window.scrollY || window.pageYOffset || 0;
  cachedScrollY = sy;
  for (let i = 0; i < rectRecords.length; i++) {
    const rec = rectRecords[i];
    if (!rec.el || !rec.el.isConnected) continue;
    const r = rec.el.getBoundingClientRect();
    rec.top = r.top + sy;
    rec.height = r.height;
    rec.width = r.width;
  }
  scrollDirty = true;
}

export function trackRect(el) {
  const rec = { el, top: 0, height: 0, width: 0 };
  rectRecords.push(rec);
  const r = el.getBoundingClientRect();
  const sy = window.scrollY || window.pageYOffset || 0;
  rec.top = r.top + sy;
  rec.height = r.height;
  rec.width = r.width;
  return rec;
}

export function onResize(fn) {
  resizeListeners.add(fn);
}

export function getViewport() {
  return { vw: cachedVW, vh: cachedVH, scrollY: cachedScrollY };
}

let resizeTimer = 0;
function scheduleRemeasure() {
  if (resizeTimer) return;
  resizeTimer = requestAnimationFrame(() => {
    resizeTimer = 0;
    measureRects();
    resizeListeners.forEach((fn) => fn(cachedVW, cachedVH));
  });
}

window.addEventListener('scroll', () => {
  cachedScrollY = window.scrollY || window.pageYOffset || 0;
  scrollDirty = true;
  Scheduler.wake();
}, { passive: true });

window.addEventListener('resize', scheduleRemeasure, { passive: true });

if (typeof ResizeObserver !== 'undefined' && document.body) {
  new ResizeObserver(() => scheduleRemeasure()).observe(document.body);
}

export const Scheduler = (() => {
  const tasks = new Map();
  let rafId = 0;
  let running = false;
  let lastTime = performance.now();

  const nearObserver = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const taskId = entry.target.dataset.rafTask;
          const task = tasks.get(taskId);
          if (task) {
            task.near = entry.isIntersecting;
            if (task.near) wake();
          }
        }
      }, { rootMargin: '600px 0px 600px 0px' })
    : null;

  function register(id, { el = null, always = false, fn }) {
    const task = { id, el, always, near: !el || always, fn };
    tasks.set(id, task);
    if (el && nearObserver) {
      el.dataset.rafTask = id;
      nearObserver.observe(el);
    }
    wake();
    return () => unregister(id);
  }

  function unregister(id) {
    const task = tasks.get(id);
    if (task && task.el && nearObserver) nearObserver.unobserve(task.el);
    tasks.delete(id);
  }

  function tick(now) {
    rafId = 0;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    let keepAlive = false;

    tasks.forEach((task) => {
      if (!task.always && !task.near) return;
      const needsMore = task.fn({
        now,
        dt,
        scrollY: cachedScrollY,
        vh: cachedVH,
        vw: cachedVW,
        scrollDirty
      });
      if (needsMore) keepAlive = true;
    });

    scrollDirty = false;
    if (keepAlive) {
      rafId = requestAnimationFrame(tick);
    } else {
      running = false;
    }
  }

  function wake() {
    if (running) return;
    running = true;
    lastTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  return { register, unregister, wake };
})();

const upgradedUrls = new Set();
export function upgradeDishImage(imgEl, largeSrc) {
  if (!imgEl || !largeSrc || imgEl.dataset.upgradedSrc === largeSrc) return;
  if (upgradedUrls.has(largeSrc)) {
    imgEl.src = largeSrc;
    imgEl.dataset.upgradedSrc = largeSrc;
    return;
  }
  const loader = new Image();
  loader.decoding = 'async';
  loader.src = largeSrc;
  const apply = () => {
    upgradedUrls.add(largeSrc);
    imgEl.src = largeSrc;
    imgEl.dataset.upgradedSrc = largeSrc;
  };
  if (typeof loader.decode === 'function') {
    loader.decode().then(apply).catch(() => {});
  } else {
    loader.onload = apply;
  }
}

export function initLazyVideos() {
  const videos = Array.from(document.querySelectorAll('video[data-src-desktop]'));
  if (!videos.length) return;

  function hydrateVideo(video) {
    if (video.dataset.hydrated === '1') return;
    if (video.dataset.poster && !video.poster) {
      video.poster = video.dataset.poster;
    }
    const src = isSmallOrDataSaver() && video.dataset.srcMobile
      ? video.dataset.srcMobile
      : video.dataset.srcDesktop;
    if (!src) return;
    video.src = src;
    video.dataset.hydrated = '1';
    video.load();
  }

  const loadObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        hydrateVideo(entry.target);
        loadObserver.unobserve(entry.target);
      }
    }
  }, { rootMargin: '600px 0px 600px 0px' });

  const playObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const vid = entry.target;
      if (isReducedMotion) {
        vid.pause();
        continue;
      }
      if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
        hydrateVideo(vid);
        const p = vid.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else {
        vid.pause();
      }
    }
  }, { threshold: [0, 0.15, 0.5] });

  videos.forEach((v) => {
    loadObserver.observe(v);
    playObserver.observe(v);
  });
}

export function getLocalZonedClock(timeZone = 'Asia/Kolkata', nowDate = new Date()) {
  try {
    const fmt = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const parts = Object.fromEntries(fmt.formatToParts(nowDate).map((p) => [p.type, p.value]));
    const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return {
      isoDate: `${parts.year}-${parts.month}-${parts.day}`,
      dayIdx: weekdayMap[parts.weekday] ?? nowDate.getDay(),
      hour: Number(parts.hour) % 24,
      minute: Number(parts.minute)
    };
  } catch {
    return {
      isoDate: `${nowDate.getFullYear()}-${String(nowDate.getMonth() + 1).padStart(2, '0')}-${String(nowDate.getDate()).padStart(2, '0')}`,
      dayIdx: nowDate.getDay(),
      hour: nowDate.getHours(),
      minute: nowDate.getMinutes()
    };
  }
}

export function getOpenStatus(restaurantConfig, nowDate = new Date()) {
  const { openingHours, timezone = 'Asia/Kolkata', specialClosures = {} } = restaurantConfig;
  const clk = getLocalZonedClock(timezone, nowDate);
  const nowMins = clk.hour * 60 + clk.minute;

  if (specialClosures[clk.isoDate]) {
    return { isOpen: false, text: specialClosures[clk.isoDate].toUpperCase() };
  }

  const prevIdx = (clk.dayIdx + 6) % 7;
  const prevRule = openingHours[prevIdx];
  if (prevRule && !prevRule.closed && prevRule.open && prevRule.close) {
    const [poH, poM] = prevRule.open.split(':').map(Number);
    const [pcH, pcM] = prevRule.close.split(':').map(Number);
    const pOpen = poH * 60 + poM;
    const pClose = pcH * 60 + pcM;
    if (pClose < pOpen && nowMins < pClose) {
      return { isOpen: true, text: `OPEN NOW · UNTIL ${prevRule.close}` };
    }
  }

  const todayRule = openingHours[clk.dayIdx];
  if (!todayRule || todayRule.closed) {
    for (let offset = 1; offset <= 7; offset++) {
      const nextRule = openingHours[(clk.dayIdx + offset) % 7];
      if (nextRule && !nextRule.closed) {
        return {
          isOpen: false,
          text: offset === 1
            ? `CLOSED TODAY · OPENS TOMORROW ${nextRule.open}`
            : `CLOSED TODAY · OPENS ${nextRule.day.toUpperCase()} ${nextRule.open}`
        };
      }
    }
    return { isOpen: false, text: 'CLOSED TODAY' };
  }

  const [oH, oM] = todayRule.open.split(':').map(Number);
  const [cH, cM] = todayRule.close.split(':').map(Number);
  const openMins = oH * 60 + oM;
  let closeMins = cH * 60 + cM;
  if (closeMins <= openMins) closeMins += 1440;

  if (nowMins >= openMins && nowMins < closeMins) {
    return { isOpen: true, text: `OPEN NOW · UNTIL ${todayRule.close}` };
  }

  if (nowMins < openMins) {
    return { isOpen: false, text: `OPENS AT ${todayRule.open} TODAY` };
  }

  const tmrRule = openingHours[(clk.dayIdx + 1) % 7];
  if (tmrRule && !tmrRule.closed) {
    return { isOpen: false, text: `CLOSED FOR TONIGHT · OPENS ${tmrRule.day.toUpperCase()} ${tmrRule.open}` };
  }
  return { isOpen: false, text: 'CLOSED FOR TONIGHT' };
}
