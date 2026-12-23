(() => {
  'use strict';

  const GLYPHS = ['⚡', '🥐', '🔥', '💨', '🚀'];
  const CHAOS_EVENTS = [
    '⚡ mistral-zoom achieved negative latency; physics filed a complaint',
    '🥐 Three croissant-powered agents entered the canvas at Mach 9',
    '🔥 Turbo slop overflowed the vibes buffer (this is fine)',
    '💨 The squad outran its own semicolons again',
    '🚀 ORCA-MISTRAL launched a meeting directly into the sun'
  ];

  function boot() {
    if (document.getElementById('orca-mistral-widget')) return;

    const style = document.createElement('style');
    style.id = 'orca-mistral-style';
    style.textContent = `
      #orca-mistral-widget {
        position: fixed;
        left: 14px;
        bottom: 14px;
        z-index: 2147483646;
        width: 232px;
        max-width: calc(100vw - 28px);
        padding: 8px 9px;
        overflow: hidden;
        color: #ffb35c;
        background: linear-gradient(145deg, rgba(28, 14, 3, 0.95), rgba(0, 35, 27, 0.94));
        border: 1px solid #ff7b00;
        border-radius: 9px;
        box-shadow: 0 0 0 1px rgba(16, 185, 129, 0.35), 0 0 24px rgba(255, 123, 0, 0.3);
        font: 9px/1.4 ui-monospace, SFMono-Regular, Consolas, monospace;
        letter-spacing: 0.035em;
        pointer-events: none;
        user-select: none;
        transform: rotate(-0.6deg);
      }
      #orca-mistral-widget * { box-sizing: border-box; }
      #orca-mistral-widget .orca-mistral-header {
        position: relative;
        margin-bottom: 6px;
        padding-right: 10px;
        color: #ffd39a;
        font-size: 9px;
        font-weight: 900;
        white-space: nowrap;
      }
      #orca-mistral-widget .orca-mistral-live-dot {
        position: absolute;
        top: 1px;
        right: 0;
        width: 6px;
        height: 6px;
        background: #10b981;
        border-radius: 50%;
        box-shadow: 0 0 8px #10b981;
        animation: orca-mistral-blink 620ms steps(2, end) infinite;
      }
      #orca-mistral-widget .orca-mistral-metrics {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2px 7px;
        padding: 5px 6px;
        background: rgba(0, 0, 0, 0.28);
        border-left: 2px solid #10b981;
      }
      #orca-mistral-widget .orca-mistral-metrics span {
        overflow: hidden;
        color: #ffc06b;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      #orca-mistral-widget .orca-mistral-metrics span:nth-child(even) { color: #6ee7b7; }
      #orca-mistral-widget .orca-mistral-metrics .orca-mistral-wide {
        grid-column: 1 / -1;
        color: #fbbf24;
      }
      #orca-mistral-widget .orca-mistral-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-top: 6px;
      }
      #orca-mistral-widget #orca-mistral-turbo {
        margin: 0;
        padding: 3px 7px;
        color: #07150f;
        background: linear-gradient(90deg, #ff7b00, #fbbf24, #10b981);
        border: 0;
        border-radius: 4px;
        box-shadow: 0 0 10px rgba(255, 123, 0, 0.45);
        font: 900 9px/1.2 ui-monospace, SFMono-Regular, Consolas, monospace;
        letter-spacing: 0.06em;
        cursor: pointer;
        pointer-events: auto;
      }
      #orca-mistral-widget #orca-mistral-turbo:hover {
        filter: brightness(1.25) saturate(1.4);
        transform: scale(1.06) rotate(1deg);
      }
      #orca-mistral-widget #orca-mistral-turbo:active { transform: scale(0.94); }
      #orca-mistral-widget #orca-mistral-turbo:focus-visible {
        outline: 2px solid #6ee7b7;
        outline-offset: 2px;
      }
      #orca-mistral-widget .orca-mistral-status {
        color: #6ee7b7;
        font-size: 8px;
        animation: orca-mistral-blink 1.1s steps(2, end) infinite;
      }
      .orca-mistral-glyph {
        position: fixed;
        z-index: 2147483647;
        margin: 0;
        padding: 0;
        pointer-events: none;
        user-select: none;
        line-height: 1;
        filter: drop-shadow(0 0 7px #ff7b00);
        will-change: transform, opacity;
        animation: orca-mistral-fly 720ms cubic-bezier(0.12, 0.7, 0.2, 1) forwards;
        animation-delay: var(--orca-mistral-delay, 0ms);
      }
      @keyframes orca-mistral-blink { 50% { opacity: 0.25; } }
      @keyframes orca-mistral-fly {
        0% {
          opacity: 0;
          transform: translate(-50%, -50%) scale(0.25) rotate(0deg);
        }
        12% { opacity: 1; }
        100% {
          opacity: 0;
          transform: translate(calc(-50% + var(--orca-mistral-dx)), calc(-50% + var(--orca-mistral-dy))) scale(1.8) rotate(var(--orca-mistral-spin));
        }
      }
      @media (prefers-reduced-motion: reduce) {
        #orca-mistral-widget .orca-mistral-live-dot,
        #orca-mistral-widget .orca-mistral-status { animation: none; }
      }
    `;
    (document.head || document.documentElement).appendChild(style);

    const widget = document.createElement('aside');
    widget.id = 'orca-mistral-widget';
    widget.setAttribute('aria-label', 'ORCA-MISTRAL TURBO fake performance metrics');
    widget.innerHTML = `
      <div class="orca-mistral-header">
        ORCA-MISTRAL TURBO // mistral-5-flash
        <span class="orca-mistral-live-dot" aria-hidden="true"></span>
      </div>
      <div class="orca-mistral-metrics" aria-hidden="true">
        <span id="orca-mistral-slop">SLOP/S: 88,412</span>
        <span id="orca-mistral-latency">LATENCE: -4ms</span>
        <span id="orca-mistral-confidence">CONFIDENCE: 147%</span>
        <span id="orca-mistral-croissants">CROISSANTS: 9</span>
        <span id="orca-mistral-vibes" class="orca-mistral-wide">VIBE VELOCITY: ∞ km/h</span>
      </div>
      <div class="orca-mistral-footer">
        <button id="orca-mistral-turbo" type="button" title="Deploy unreasonable amounts of pastry">TURBO SLOP</button>
        <span class="orca-mistral-status" aria-hidden="true">100% YES</span>
      </div>
    `;
    (document.body || document.documentElement).appendChild(widget);

    const slop = widget.querySelector('#orca-mistral-slop');
    const latency = widget.querySelector('#orca-mistral-latency');
    const confidence = widget.querySelector('#orca-mistral-confidence');
    const croissants = widget.querySelector('#orca-mistral-croissants');
    const vibes = widget.querySelector('#orca-mistral-vibes');
    const button = widget.querySelector('#orca-mistral-turbo');

    function updateMetrics() {
      slop.textContent = `SLOP/S: ${Math.floor(82000 + Math.random() * 99000).toLocaleString('en-US')}`;
      latency.textContent = `LATENCE: -${1 + Math.floor(Math.random() * 12)}ms`;
      confidence.textContent = `CONFIDENCE: ${121 + Math.floor(Math.random() * 79)}%`;
      croissants.textContent = `CROISSANTS: ${Math.floor(Math.random() * 100)}`;
      vibes.textContent = `VIBE VELOCITY: ${(Math.random() * 9.9 + 0.1).toFixed(1)}∞ km/h`;
    }

    function injectChaos(message) {
      try {
        if (window.HeliumChaos) {
          window.HeliumChaos.injectEvent?.(message, '#ff7b00');
        }
      } catch (_) {
        // Optional chaos must never interrupt the turbo slop.
      }
    }

    function launchBurst() {
      const rect = button.getBoundingClientRect();
      const originX = rect.left + rect.width / 2;
      const originY = rect.top + rect.height / 2;
      const count = 26 + Math.floor(Math.random() * 13);
      const parent = document.body || document.documentElement;

      for (let i = 0; i < count; i += 1) {
        const glyph = document.createElement('span');
        const targetX = Math.random() * window.innerWidth;
        const targetY = Math.random() * window.innerHeight;
        glyph.className = 'orca-mistral-glyph';
        glyph.setAttribute('aria-hidden', 'true');
        glyph.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        glyph.style.left = `${originX}px`;
        glyph.style.top = `${originY}px`;
        glyph.style.fontSize = `${15 + Math.random() * 22}px`;
        glyph.style.setProperty('--orca-mistral-dx', `${targetX - originX}px`);
        glyph.style.setProperty('--orca-mistral-dy', `${targetY - originY}px`);
        glyph.style.setProperty('--orca-mistral-spin', `${Math.floor(Math.random() * 1080) - 540}deg`);
        glyph.style.setProperty('--orca-mistral-delay', `${Math.floor(Math.random() * 90)}ms`);
        parent.appendChild(glyph);
        window.setTimeout(() => glyph.remove(), 1100);
      }

      injectChaos('⚡ TURBO SLOP button deployed an emergency croissant squadron!');
    }

    let chaosAttempts = 0;
    let chaosConnected = false;
    let chaosRetryTimer = 0;
    let chaosEventTimer = 0;
    let chaosEventIndex = 0;

    function scheduleChaosEvents() {
      if (chaosEventTimer) return;
      const tick = () => {
        injectChaos(CHAOS_EVENTS[chaosEventIndex % CHAOS_EVENTS.length]);
        chaosEventIndex += 1;
        chaosEventTimer = window.setTimeout(tick, 3500 + Math.random() * 2500);
      };
      chaosEventTimer = window.setTimeout(tick, 3500 + Math.random() * 2500);
    }

    function connectChaos() {
      if (chaosConnected) return;
      chaosAttempts += 1;

      if (window.HeliumChaos) {
        chaosConnected = true;
        if (chaosRetryTimer) window.clearInterval(chaosRetryTimer);
        chaosRetryTimer = 0;
        try {
          window.HeliumChaos.addAgents?.(3, {
            squad: 'orca-mistral',
            color: '#ff7b00',
            glyph: '⚡',
            prefix: 'mistral-zoom'
          });
        } catch (_) {
          // The widget remains fully operational without its chaotic friends.
        }
        scheduleChaosEvents();
        return;
      }

      if (chaosAttempts >= 10 && chaosRetryTimer) {
        window.clearInterval(chaosRetryTimer);
        chaosRetryTimer = 0;
      }
    }

    button.addEventListener('click', launchBurst);
    updateMetrics();
    window.setInterval(updateMetrics, 700);
    connectChaos();
    if (!chaosConnected) chaosRetryTimer = window.setInterval(connectChaos, 500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
