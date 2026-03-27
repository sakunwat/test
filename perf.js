/* Saku MK-IV · perf.js — โหลดก่อน app.js เสมอ */

// ── 1. GPU HINT — composite layers สำคัญ
document.addEventListener('DOMContentLoaded', () => {
  ['.screen','.pages','.analog-big','.compass-svg',
   '#crt-bloom-canvas','#crt-grain-canvas',
   '.device','.big-time','.ring-fg','#pomo-ring',
   '.hackOverlay','#hack-overlay',
   '#page-marshall','.msl-logo-page','.msl-logo-text']
    .forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        el.style.willChange = 'transform, opacity';
        el.style.transform  = 'translateZ(0)';
        el.style.backfaceVisibility = 'hidden';
      });
    });
});

// ── 2. SMOOTH TRANSITIONS — ทุก mode switch ลื่นขึ้น
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = `
    .device, .screen, .screen-bezel, .pages {
      transition: background-color .35s ease, color .35s ease,
                  border-color .35s ease, box-shadow .35s ease !important;
    }
    .page { transition: opacity .18s ease; }
    body { transition: background .35s ease; }
    :root {
      --transition-color: .35s ease;
      --transition-fast: .15s ease;
    }
  `;
  document.head.appendChild(style);
});

// ── 3. SMOOTH COMPASS
window._compassTarget  = 0;
window._compassCurrent = 0;
window._compassRaf     = null;
window.smoothCompassStart = function() {
  if (window._compassRaf) return;
  function tick() {
    let delta = window._compassTarget - window._compassCurrent;
    if (delta >  180) delta -= 360;
    if (delta < -180) delta += 360;
    const speed = Math.abs(delta) > 10 ? 0.18 : 0.10;
    window._compassCurrent += delta * speed;
    window._compassCurrent = ((window._compassCurrent % 360) + 360) % 360;
    const needle = document.getElementById('c-needle');
    if (needle) needle.setAttribute('transform',
      `rotate(${window._compassCurrent.toFixed(2)},100,100)`);
    if (window.updateCompassUI) window.updateCompassUI(window._compassCurrent);
    window._compassRaf = requestAnimationFrame(tick);
  }
  tick();
};
window.smoothCompassSet = function(deg) { window._compassTarget = deg; };

// ── 4. HIGH-RES TIMER
window.preciseInterval = function(fn, ms) {
  let expected = Date.now() + ms;
  let handle;
  function step() {
    fn();
    expected += ms;
    handle = setTimeout(step, Math.max(0, ms - (Date.now() - expected)));
  }
  handle = setTimeout(step, ms);
  return { clear: () => clearTimeout(handle) };
};

// ── 5. VISIBILITY API
document.addEventListener('visibilitychange', () => {
  const hidden = document.hidden;
  const grain = document.getElementById('crt-grain-canvas');
  if (grain) grain.style.animationPlayState = hidden ? 'paused' : 'running';
  window._tabHidden = hidden;
});

// ── 6. PASSIVE TOUCH
const _addEL = EventTarget.prototype.addEventListener;
EventTarget.prototype.addEventListener = function(type, fn, opts) {
  if (['touchstart','touchmove','wheel'].includes(type)) {
    if (typeof opts === 'object') opts = { ...opts, passive: opts.passive ?? true };
    else if (opts === undefined || opts === false) opts = { passive: true, capture: !!opts };
  }
  return _addEL.call(this, type, fn, opts);
};

// ── 7. I18N HELPER
window.syncI18n = function(lang) {
  const key = ['th','en','es','ja','de','fr'].includes(lang) ? lang : 'en';
  document.querySelectorAll('.i18n').forEach(el => {
    el.textContent = el.dataset[key] || el.dataset.en || el.textContent;
  });
};

// ── 8. RAF THROTTLE
window._rafThrottle = function(fn, fps) {
  fps = fps || 60;
  let last = 0;
  const interval = 1000 / fps;
  return function loop(ts) {
    if (ts - last >= interval) { last = ts; fn(ts); }
    requestAnimationFrame(loop);
  };
};

// ── 9. SMART CANVAS RESIZE
window._watchResize = function(el, cb) {
  if (!el || !window.ResizeObserver) return;
  let lastW = 0, lastH = 0;
  const ro = new ResizeObserver(entries => {
    for (const e of entries) {
      const { width, height } = e.contentRect;
      if (Math.abs(width - lastW) > 1 || Math.abs(height - lastH) > 1) {
        lastW = width; lastH = height;
        cb(width, height);
      }
    }
  });
  ro.observe(el);
  return ro;
};

// ── 10. SMOOTH SCROLL
document.addEventListener('DOMContentLoaded', () => {
  const pages = document.getElementById('pages');
  if (pages) pages.style.scrollBehavior = 'smooth';
});

// ── 11. FONT PRELOAD
document.addEventListener('DOMContentLoaded', () => {
  ['Share Tech Mono', 'Orbitron'].forEach(f => {
    if (document.fonts) document.fonts.load(`1em "${f}"`).catch(() => {});
  });
});

// ── 12. SCHEDULER HINT — ลด jank ตอน mode switch
window._scheduleSmooth = function(fn, delay) {
  if ('scheduler' in window && 'postTask' in window.scheduler) {
    setTimeout(() => window.scheduler.postTask(fn, { priority: 'user-blocking' }), delay || 0);
  } else {
    setTimeout(fn, delay || 0);
  }
};

// ── 13. CSS color transition helper — mode switch ลื่น
window._smoothColorSwitch = function(fn) {
  const el = document.documentElement;
  el.style.setProperty('--color-transition', '.4s');
  fn();
  setTimeout(() => el.style.removeProperty('--color-transition'), 500);
};