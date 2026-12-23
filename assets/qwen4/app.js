/* ==========================================================================
   actualspirit.com/qwen4 — interactions
   Reveal + counters, reasoning stream, generated-code iframe,
   Gray–Scott reaction–diffusion, Mandelbrot explorer.
   No dependencies; everything reads the site's CSS custom properties.
   ========================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('q4-js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }
  function hexToRgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mix(a, b, t) {
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }
  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

  /* ---------- reveal on scroll (deterministic sweep; immune to IO throttling) ---------- */
  var revealEls = $$('.q4-reveal');
  var pendingReveal = revealEls.slice();
  function revealSweep() {
    pendingReveal = pendingReveal.filter(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9) { el.classList.add('on'); return false; }
      return true;
    });
    if (!pendingReveal.length) {
      window.removeEventListener('scroll', scheduleReveal);
      window.removeEventListener('resize', scheduleReveal);
      clearInterval(sweepTimer);
    }
  }
  var sweepTimer = setInterval(function () {
    revealSweep();
    if (!pendingReveal.length) clearInterval(sweepTimer);
  }, 400);
  var lastSweep = 0;
  function scheduleReveal() {
    var now = Date.now();
    if (now - lastSweep < 80) return;
    lastSweep = now;
    revealSweep();
  }
  if (reduced) {
    revealEls.forEach(function (el) { el.classList.add('on'); });
    pendingReveal = [];
  } else {
    window.addEventListener('scroll', scheduleReveal, { passive: true });
    window.addEventListener('resize', scheduleReveal);
    revealSweep();
  }

  /* ---------- hero counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var group = el.getAttribute('data-group') === '1';
    function fmt(v) { return group ? Math.round(v).toLocaleString('en-US') : v.toFixed(dec); }
    if (reduced) { el.textContent = fmt(target); return; }
    var dur = 1300, t0 = performance.now();
    (function tick(t) {
      var p = clamp((t - t0) / dur, 0, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * e);
      if (p < 1) requestAnimationFrame(tick); else el.textContent = fmt(target);
    })(t0);
  }
  var statsEl = $('.q4-stats');
  if (statsEl) {
    if ('IntersectionObserver' in window) {
      var so = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            $$('[data-count]', statsEl).forEach(animateCount);
            so.disconnect();
          }
        });
      }, { threshold: 0.3 });
      so.observe(statsEl);
    } else {
      $$('[data-count]', statsEl).forEach(animateCount);
    }
  }

  /* ---------- reasoning stream ---------- */
  var reasonSrc = $('#reason-src');
  var reasonStream = $('#reason-stream');
  var reasonReplay = $('#reason-replay');
  var reasonText = reasonSrc ? reasonSrc.textContent.replace(/\s+$/, '') : '';
  var reasonTimer = null;

  function renderReasonFull() {
    if (!reasonStream) return;
    reasonStream.textContent = reasonText;
  }
  function streamReason() {
    if (!reasonStream) return;
    if (reasonTimer) clearInterval(reasonTimer);
    if (reduced) { renderReasonFull(); return; }
    var idx = 0;
    var cursor = document.createElement('span');
    cursor.className = 'q4-cursor';
    reasonStream.textContent = '';
    reasonStream.appendChild(cursor);
    reasonTimer = setInterval(function () {
      idx = Math.min(reasonText.length, idx + 9);
      reasonStream.textContent = reasonText.slice(0, idx);
      reasonStream.appendChild(cursor);
      reasonStream.scrollTop = reasonStream.scrollHeight;
      if (idx >= reasonText.length) {
        clearInterval(reasonTimer); reasonTimer = null;
        cursor.remove();
      }
    }, 16);
  }
  if (reasonStream && 'IntersectionObserver' in window) {
    var thinkSec = $('#thinking');
    var rto = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { streamReason(); rto.disconnect(); }
      });
    }, { threshold: 0.25 });
    rto.observe(thinkSec);
  } else if (reasonStream) {
    renderReasonFull();
  }
  if (reasonReplay) reasonReplay.addEventListener('click', streamReason);

  /* ---------- generated tesseract ---------- */
  var tpl = $('#tesseract-src');
  var frame = $('#tesseract-frame');
  var codeEl = $('#tesseract-code');
  var reloadBtn = $('#tesseract-reload');
  function tesseractSrc() {
    var s = tpl ? tpl.innerHTML : '';
    if (!/^\s*<!doctype/i.test(s)) s = '<!DOCTYPE html>\n' + s;
    return s;
  }
  function loadTesseract() { if (frame && tpl) frame.srcdoc = tesseractSrc(); }
  if (codeEl && tpl) codeEl.textContent = tesseractSrc();
  if (frame && !frame.hasAttribute('srcdoc')) loadTesseract(); // static srcdoc already in markup when available
  if (reloadBtn) reloadBtn.addEventListener('click', loadTesseract);

  /* ---------- theme awareness ---------- */
  var themeRefreshers = [];
  function readThemeInto(state) {
    state.paper = hexToRgb(cssVar('--paper'));
    state.accent = hexToRgb(cssVar('--accent'));
    state.ink = hexToRgb(cssVar('--ink'));
    state.paper2 = hexToRgb(cssVar('--paper-2'));
  }
  if (window.MutationObserver) {
    new MutationObserver(function () {
      themeRefreshers.forEach(function (fn) { fn(); });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  /* ================= Gray–Scott reaction–diffusion ================= */
  function makeRD(canvas) {
    var ctx = canvas.getContext('2d', { alpha: false });
    var off = document.createElement('canvas');
    var octx = off.getContext('2d');
    var state = { paper: [243, 240, 230], accent: [85, 48, 138], ink: [22, 20, 27], paper2: [234, 229, 214] };
    var W = 0, H = 0, u, v, u2, v2, img;
    var f = 0.0545, k = 0.062;
    var SUB = 6, DU = 0.16, DV = 0.08;
    var running = !reduced, visible = true, raf = 0;
    var lut = new Uint8ClampedArray(256 * 3);
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var note = $('#rd-note');

    function buildLut() {
      for (var i = 0; i < 256; i++) {
        var t = i / 255, c;
        if (t < 0.55) c = mix(state.paper, state.accent, t / 0.55);
        else c = mix(state.accent, state.ink, (t - 0.55) / 0.45);
        lut[i * 3] = c[0]; lut[i * 3 + 1] = c[1]; lut[i * 3 + 2] = c[2];
      }
    }
    function refreshTheme() { readThemeInto(state); buildLut(); }
    themeRefreshers.push(refreshTheme);

    function seed() {
      u = new Float32Array(W * H); v = new Float32Array(W * H);
      u2 = new Float32Array(W * H); v2 = new Float32Array(W * H);
      u.fill(1);
      var i;
      for (i = 0; i < W * H; i += 9) { // sparse noise
        var x = (Math.random() * W) | 0, y = (Math.random() * H) | 0;
        v[y * W + x] = 0.4 + Math.random() * 0.6;
      }
      for (var s = 0; s < 7; s++) { // filled squares
        var sx = 4 + ((Math.random() * (W - 8)) | 0);
        var sy = 4 + ((Math.random() * (H - 8)) | 0);
        var r = 2 + ((Math.random() * 3) | 0);
        for (var yy = sy - r; yy <= sy + r; yy++)
          for (var xx = sx - r; xx <= sx + r; xx++)
            if (xx >= 0 && yy >= 0 && xx < W && yy < H) { v[yy * W + xx] = 1; u[yy * W + xx] = 0.3; }
      }
    }
    function resize() {
      var cw = canvas.clientWidth || 300, ch = canvas.clientHeight || 300;
      canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
      W = clamp(Math.round(cw / 3), 100, 300);
      H = clamp(Math.round(ch / 3), 80, 240);
      off.width = W; off.height = H;
      img = octx.createImageData(W, H);
      seed();
    }
    function step() {
      var y, x, i;
      for (y = 1; y < H - 1; y++) {
        var row = y * W;
        for (x = 1; x < W - 1; x++) {
          i = row + x;
          var lu = 0.2 * (u[i - 1] + u[i + 1] + u[i - W] + u[i + W]) +
                   0.05 * (u[i - W - 1] + u[i - W + 1] + u[i + W - 1] + u[i + W + 1]) - u[i];
          var lv = 0.2 * (v[i - 1] + v[i + 1] + v[i - W] + v[i + W]) +
                   0.05 * (v[i - W - 1] + v[i - W + 1] + v[i + W - 1] + v[i + W + 1]) - v[i];
          var uvv = u[i] * v[i] * v[i];
          u2[i] = u[i] + DU * lu - uvv + f * (1 - u[i]);
          v2[i] = v[i] + DV * lv + uvv - (f + k) * v[i];
        }
      }
      // no-flux boundary: copy edges
      for (x = 0; x < W; x++) { u2[x] = u2[W + x]; u2[(H - 1) * W + x] = u2[(H - 2) * W + x]; }
      for (y = 0; y < H; y++) { u2[y * W] = u2[y * W + 1]; u2[y * W + W - 1] = u2[y * W + W - 2]; }
      var t; t = u; u = u2; u2 = t; t = v; v = v2; v2 = t;
    }
    function render() {
      var d = img.data;
      for (var i = 0; i < W * H; i++) {
        var t = clamp(v[i] * 2.6, 0, 1);
        var li = (t * 255) | 0;
        d[i * 4] = lut[li * 3]; d[i * 4 + 1] = lut[li * 3 + 1];
        d[i * 4 + 2] = lut[li * 3 + 2]; d[i * 4 + 3] = 255;
      }
      octx.putImageData(img, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(off, 0, 0, canvas.width, canvas.height);
    }
    var frameNo = 0, wasVisible = false, warmup = 0;
    function frameLoop() {
      raf = 0;
      if (!running || document.hidden) return;
      frameNo++;
      if (visible ? (frameNo & 31) === 1 : (frameNo & 7) === 1) { // re-check position: often while off-screen, rarely while on
        var r = canvas.getBoundingClientRect();
        var nowVisible = r.bottom > -100 && r.top < window.innerHeight + 100;
        if (nowVisible && !wasVisible) warmup = 900; // fast-forward when it first comes into view
        visible = nowVisible;
      }
      if (visible) {
        var wasVisible2 = wasVisible;
        wasVisible = true;
        var n = warmup > 0 ? Math.min(warmup, 90) : SUB;
        warmup = Math.max(0, warmup - n);
        for (var s = 0; s < n; s++) step();
        render();
      } else {
        wasVisible = false;
      }
      raf = requestAnimationFrame(frameLoop);
    }
    function kick() { if (!raf && running && !document.hidden) raf = requestAnimationFrame(frameLoop); }

    // pointer seeding
    var painting = false;
    function paintAt(ev) {
      var rect = canvas.getBoundingClientRect();
      var gx = Math.round((ev.clientX - rect.left) / rect.width * W);
      var gy = Math.round((ev.clientY - rect.top) / rect.height * H);
      var r = 5;
      for (var dy = -r; dy <= r; dy++)
        for (var dx = -r; dx <= r; dx++) {
          if (dx * dx + dy * dy > r * r) continue;
          var x = gx + dx, y = gy + dy;
          if (x >= 0 && y >= 0 && x < W && y < H) { v[y * W + x] = 1; u[y * W + x] = 0.2; }
        }
      kick();
    }
    canvas.addEventListener('pointerdown', function (ev) {
      painting = true; canvas.setPointerCapture(ev.pointerId); paintAt(ev); ev.preventDefault();
    });
    canvas.addEventListener('pointermove', function (ev) { if (painting) paintAt(ev); });
    canvas.addEventListener('pointerup', function () { painting = false; });
    canvas.addEventListener('pointercancel', function () { painting = false; });

    // controls
    var pauseBtn = $('#rd-pause');
    if (pauseBtn) {
      pauseBtn.textContent = running ? 'Pause' : 'Start';
      pauseBtn.setAttribute('aria-pressed', String(!running));
      pauseBtn.addEventListener('click', function () {
        running = !running;
        pauseBtn.textContent = running ? 'Pause' : 'Start';
        pauseBtn.setAttribute('aria-pressed', String(!running));
        kick();
      });
    }
    var reseedBtn = $('#rd-reseed');
    if (reseedBtn) reseedBtn.addEventListener('click', function () { seed(); render(); kick(); });
    $$('.q4-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        $$('.q4-preset').forEach(function (b) { b.classList.remove('is-on'); });
        btn.classList.add('is-on');
        f = parseFloat(btn.getAttribute('data-f'));
        k = parseFloat(btn.getAttribute('data-k'));
        if (note) note.textContent = 'Two virtual chemicals diffuse and react on a grid. Drag on the canvas to seed the reaction. f = ' +
          f.toFixed(4) + ', k = ' + k.toFixed(4) + ' · Du = 0.16, Dv = 0.08 · 6 substeps/frame.';
        seed(); render(); kick();
      });
    });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { resize(); render(); kick(); }, 250);
    });

    refreshTheme();
    resize();
    render();
    kick();
  }

  /* ================= Mandelbrot explorer ================= */
  function makeMB(canvas) {
    var ctx = canvas.getContext('2d', { alpha: false });
    var state = { paper: [243, 240, 230], accent: [85, 48, 138], ink: [22, 20, 27], paper2: [234, 229, 214] };
    var cx = -0.6, cy = 0, scale = 3.4;
    var iters = 160;
    var W = 0, H = 0, img;
    var row = 0, raf = 0;
    var dpr = Math.min(1.5, window.devicePixelRatio || 1);
    var meta = $('#mb-meta');
    var MIN_SCALE = 3e-13;
    var lut = new Uint8ClampedArray(256 * 3);

    function buildLut() {
      for (var i = 0; i < 256; i++) {
        var t = i / 255, c;
        if (t < 0.62) c = mix(state.paper, state.accent, t / 0.62);
        else c = mix(state.accent, state.ink, (t - 0.62) / 0.38);
        lut[i * 3] = c[0]; lut[i * 3 + 1] = c[1]; lut[i * 3 + 2] = c[2];
      }
    }
    function refreshTheme() { readThemeInto(state); buildLut(); rerender(); }
    themeRefreshers.push(refreshTheme);

    function iterations() {
      return Math.min(520, 160 + Math.floor(Math.log10(3.4 / scale) * 55));
    }
    function updateMeta(extra) {
      if (!meta) return;
      iters = iterations();
      meta.textContent = 'centre ' + cx.toFixed(6) + (cy < 0 ? ' − ' : ' + ') + Math.abs(cy).toFixed(6) + 'i · width ' +
        scale.toExponential(2).replace('e', '×10^') + ' · ' + iters + ' iterations' + (extra ? ' · ' + extra : '');
    }
    function resize() {
      var cw = canvas.clientWidth || 300, ch = canvas.clientHeight || 300;
      canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
      W = canvas.width; H = canvas.height;
      img = ctx.createImageData(W, H);
      row = 0;
      cancelAnimationFrame(raf); raf = 0;
      ctx.fillStyle = 'rgb(' + state.paper.join(',') + ')';
      ctx.fillRect(0, 0, W, H);
      updateMeta();
      renderChunk();
    }
    function renderChunk() {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      if (!img) return;
      var d = img.data;
      var xRange = scale, yRange = scale * H / W;
      var chunk = Math.max(6, Math.floor(H / 28));
      var budget = performance.now() + 12; // ms per frame
      var y;
      for (y = row; y < Math.min(H, row + chunk); y++) {
        var py = cy + (y / H - 0.5) * yRange;
        for (var x = 0; x < W; x++) {
          var px = cx + (x / W - 0.5) * xRange;
          var zx = 0, zy = 0, n = 0;
          while (n < iters) {
            var zx2 = zx * zx, zy2 = zy * zy;
            if (zx2 + zy2 > 16) break;
            zy = 2 * zx * zy + py;
            zx = zx2 - zy2 + px;
            n++;
          }
          var i = (y * W + x) * 4;
          if (n >= iters) {
            d[i] = state.ink[0]; d[i + 1] = state.ink[1]; d[i + 2] = state.ink[2];
          } else {
            var mag = zx * zx + zy * zy;
            var mu = n + 1 - Math.log2(0.5 * Math.log(mag));
            if (!isFinite(mu)) mu = n;
            var t = clamp(mu / iters * 1.9, 0, 1);
            var li = (t * 255) | 0;
            d[i] = lut[li * 3]; d[i + 1] = lut[li * 3 + 1]; d[i + 2] = lut[li * 3 + 2];
          }
          d[i + 3] = 255;
        }
        if (performance.now() > budget) break;
      }
      row = y;
      ctx.putImageData(img, 0, 0, 0, 0, W, row);
      if (row < H) raf = requestAnimationFrame(renderChunk);
    }
    function rerender() {
      row = 0;
      cancelAnimationFrame(raf); raf = 0;
      ctx.fillStyle = 'rgb(' + state.paper.join(',') + ')';
      ctx.fillRect(0, 0, W, H);
      iters = iterations();
      renderChunk();
    }
    function zoomAt(fx, fy, factor) {
      // fx, fy in [0,1] canvas coords
      var mx = cx + (fx - 0.5) * scale;
      var my = cy + (fy - 0.5) * scale * H / W;
      var ns = clamp(scale / factor, MIN_SCALE, 12);
      if (ns === scale) { updateMeta('precision limit'); return; }
      cx = mx + (cx - mx) * (ns / scale);
      cy = my + (cy - my) * (ns / scale);
      scale = ns;
      iters = iterations();
      updateMeta();
      rerender();
    }
    var dragging = false, moved = false, lx = 0, ly = 0;
    canvas.addEventListener('pointerdown', function (ev) {
      dragging = true; moved = false; lx = ev.clientX; ly = ev.clientY;
      canvas.setPointerCapture(ev.pointerId); ev.preventDefault();
    });
    canvas.addEventListener('pointermove', function (ev) {
      if (!dragging) return;
      var dx = ev.clientX - lx, dy = ev.clientY - ly;
      if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
      if (moved) {
        var rect = canvas.getBoundingClientRect();
        cx -= dx / rect.width * scale;
        cy -= dy / rect.height * scale * H / W;
        lx = ev.clientX; ly = ev.clientY;
        updateMeta();
        rerender();
      }
    });
    canvas.addEventListener('pointerup', function (ev) {
      if (dragging && !moved) {
        var rect = canvas.getBoundingClientRect();
        zoomAt((ev.clientX - rect.left) / rect.width, (ev.clientY - rect.top) / rect.height, 3);
      }
      dragging = false;
    });
    canvas.addEventListener('pointercancel', function () { dragging = false; });
    canvas.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      var rect = canvas.getBoundingClientRect();
      zoomAt((ev.clientX - rect.left) / rect.width, (ev.clientY - rect.top) / rect.height,
             Math.exp(ev.deltaY * 0.0016));
    }, { passive: false });

    var inBtn = $('#mb-in'), outBtn = $('#mb-out'), resetBtn = $('#mb-reset');
    if (inBtn) inBtn.addEventListener('click', function () { zoomAt(0.5, 0.5, 1.7); });
    if (outBtn) outBtn.addEventListener('click', function () { zoomAt(0.5, 0.5, 1 / 1.7); });
    if (resetBtn) resetBtn.addEventListener('click', function () {
      cx = -0.6; cy = 0; scale = 3.4; iters = iterations(); updateMeta(); rerender();
    });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 250);
    });

    refreshTheme();
    resize();
  }

  /* ---------- boot ---------- */
  var rdCanvas = $('#rd-canvas');
  if (rdCanvas) makeRD(rdCanvas);
  var mbCanvas = $('#mb-canvas');
  if (mbCanvas) makeMB(mbCanvas);
})();