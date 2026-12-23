/* actualspirit.com/helium — zero-dependency swarm chaos engine */
(function () {
  'use strict';

  const MAX_AGENTS = 120;
  const MAX_ROSTER_CARDS = 28;
  const MAX_LOG_LINES = 40;
  const MAX_PACKETS = 140;
  const MAX_BEAMS = 45;
  const MAX_RINGS = 28;
  const MAX_SPARKS = 220;
  const MAX_BUBBLES = 9;
  const TRAIL_LEN = 11;

  const DEFAULT_DATA = {
    title: 'HELIUM // SWARM TELEMETRY',
    tagline: 'Unverified multi-agent consensus at 14.7 PSI',
    marquee: [
      'LIVE CONSENSUS: 104% (rounding error)',
      'WARNING: 3 agents agreed too quickly',
      'TOKEN PRESSURE NOMINAL',
      'NO BACKENDS WERE HARMED',
      'FORK BUDGET EXCEEDED — PRINTING MORE FORKS',
      'HALLUCINATION LEVELS: ARTISANAL',
      'CLICK CANVAS TO APPLY VORTEX THERAPY',
      'HELIUM LIFT: MAXIMUM',
    ],
    palettes: [
      {
        name: 'acid-crt',
        background: '#05070a',
        grid: 'rgba(57, 255, 20, 0.08)',
        accents: ['#39ff14', '#00f5ff', '#ff2bd6', '#ffe600', '#ff6a00', '#a855f7'],
      },
      {
        name: 'vapor-slop',
        background: '#0a0414',
        grid: 'rgba(255, 43, 214, 0.09)',
        accents: ['#ff2bd6', '#00f0ff', '#fff01f', '#7dffb3', '#ff5e5b', '#b892ff'],
      },
    ],
    agents: [
      { id: 'coordinator', name: 'coordinator', role: 'orchestrator', squad: 'core', model: 'helium-prime', color: '#ffe600', glyph: '◎', catchphrases: ['ship it!', 'who owns this?', 'consensus or bust'] },
      { id: 'helium-stage', name: 'helium-stage', role: 'dom-wrangler', squad: 'helium', model: 'acid-css', color: '#00f5ff', glyph: '◧', catchphrases: ['more scanlines', 'z-index: 99999', 'flexbox cries'] },
      { id: 'helium-chaos', name: 'helium-chaos', role: 'boids-enforcer', squad: 'helium', model: 'canvas-2d', color: '#39ff14', glyph: '✦', catchphrases: ['DPR locked', 'crank the gain', 'fork go brrr'] },
      { id: 'helium-lore', name: 'helium-lore', role: 'canon-gremlin', squad: 'helium', model: 'slop-7b', color: '#ff2bd6', glyph: '⌬', catchphrases: ['lore acquired', 'canon? maybe', 'fresh vibes'] },
      { id: 'consensus-goblin', name: 'consensus-goblin', role: 'quorum-eater', squad: 'phantom', model: 'tiny-nod', color: '#ff6a00', glyph: '▲', catchphrases: ['LGTM!', 'agreed twice', 'rubber stamp'] },
      { id: 'merge-oracle', name: 'merge-oracle', role: 'conflict-seer', squad: 'phantom', model: 'diff-mystic', color: '#a855f7', glyph: '◈', catchphrases: ['ours! theirs!', 'rebasing aura', 'zero conflicts?'] },
      { id: 'hallucination-intern', name: 'hallucination-intern', role: 'fact-free', squad: 'phantom', model: 'dream-mini', color: '#ff4d6d', glyph: '◌', catchphrases: ['trust me bro', 'citation: vibes', 'it compiles in mind'] },
      { id: 'token-launderer', name: 'token-launderer', role: 'kv-cache', squad: 'phantom', model: 'spin-cycle', color: '#7dffb3', glyph: '∞', catchphrases: ['context washed', 'zero loss*', 'warm cache'] },
      { id: 'vibe-balancer', name: 'vibe-balancer', role: 'load-feeler', squad: 'phantom', model: 'feng-shui', color: '#38bdf8', glyph: '⟁', catchphrases: ['feels O(1)', 'chi aligned', 'p99: chill'] },
      { id: 'ghost-verifier', name: 'ghost-verifier', role: 'spectral-qa', squad: 'phantom', model: 'boo-1b', color: '#e2e8f0', glyph: '☉', catchphrases: ['looks haunted', 'test passed?', 'spooky green'] },
    ],
    events: [
      '{a} handed {b} an unlabelled JSON blob',
      '{a} declared CONSENSUS while {b} blinked',
      '{a} forked {b} out of sheer enthusiasm',
      '{a} merged vibes with {b} (no conflicts!) ',
      '{a} pinged {b} using carrier pigeon TCP',
      '{a} hallucinated a faster clock for {b}',
      '{a} rubber-stamped {b} at 9,000 RPM',
      '{a} stole 42 tokens from {b}\'s pocket',
      '{a} whispered "LGTM" into the void near {b}',
      '{a} tried to rebase {b}\'s personality',
      '{a} achieved quorum with its own reflection',
      '{a} inflated the helium tank to appease {b}',
      '{a} opened a PR against physics with {b}',
      '{a} cached {b}\'s sneeze for later reuse',
      '{a} escalated a typo to the swarm council',
      '{a} asked {b} to explain the vibe mathematically',
    ],
    speechBubbles: [
      'LGTM!!',
      'CONSENSUS!',
      'WAIT—FORK!',
      'MERGE NOW',
      'zero bugs*',
      'more helium!',
      'vibes nominal',
      'who touched CSS',
      'ACK ACK ACK',
      'citation needed',
      'pure slop',
      'ship it live',
      'hold my tokens',
      'rebasing soul',
      'too fast!',
      'O(vibe)',
      'quorum reached',
      'ping 0ms lol',
      'hallucinating...',
      'trust the boids',
    ],
    metrics: [
      { id: 'tokens', label: 'TOKENS/S', unit: 'tok/s', min: 4200, max: 98400, jitter: 6800 },
      { id: 'consensus', label: 'CONSENSUS', unit: '%', min: 72, max: 114, jitter: 7.5 },
      { id: 'vibes', label: 'VIBES', unit: 'GV', min: 6.0, max: 99.9, jitter: 4.8 },
      { id: 'forks', label: 'ROGUE FORKS', unit: '', min: 0, max: 42, jitter: 3 },
      { id: 'helium', label: 'HELIUM PSI', unit: 'PSI', min: 14.2, max: 88.8, jitter: 3.1 },
    ],
    glyphs: ['✦', '◈', '◎', '▲', '⬡', '⌬', '∞', '⟁', '◧', '☉', '⚡', '◌', '✳', '⌘', '⊗', '∆'],
  };

  const PHANTOM_NAMES = [
    'slop-sommelier', 'css-shmear', 'yaml-shaman', 'boids-union-rep',
    'diff-goblin', 'prompt-rat', 'cache-phantom', 'regex-witch',
    'entropy-intern', 'quorum-duck', 'tab-hoarder', 'semicolon-cop',
    'div-soup-chef', 'token-gremlin', 'mutex-mime', 'glitch-monk',
    'loop-druid', 'pixel-ferret', 'heap-poet', 'ack-parrot',
  ];

  const STATUSES = ['VIBING', 'FORKING', 'YELLING', 'SYNCED', 'DRIFTING', 'OVERCLOCK', 'DREAMING', 'MERGING', 'ACKING', 'LURKING'];
  const PACKET_LABELS = ['ACK', 'SYN', 'TOK', 'LOL', 'PR', 'LGTM', '0xFF', 'HE', 'OK', 'PING', 'DIFF'];

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function pick(arr) {
    return arr[(Math.random() * arr.length) | 0];
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function hexToRgba(hex, alpha) {
    if (!hex || typeof hex !== 'string') return `rgba(57,255,20,${alpha})`;
    if (hex.startsWith('rgb')) {
      return hex.replace(/rgba?\(([^)]+)\)/, (_, body) => {
        const parts = body.split(',').slice(0, 3).map((s) => s.trim());
        return `rgba(${parts.join(',')},${alpha})`;
      });
    }
    let clean = hex.replace('#', '').trim();
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    if (clean.length !== 6) return `rgba(57,255,20,${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return `rgba(57,255,20,${alpha})`;
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function normalizeData(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const palettesRaw = Array.isArray(src.palettes) && src.palettes.length ? src.palettes : DEFAULT_DATA.palettes;
    const palettes = palettesRaw.map((p) => ({
      name: p.name || 'neon',
      background: p.background || p.bg || '#05070a',
      grid: p.grid || 'rgba(57,255,20,0.08)',
      accents: Array.isArray(p.accents) && p.accents.length ? p.accents : (Array.isArray(p.colors) && p.colors.length ? p.colors : DEFAULT_DATA.palettes[0].accents),
    }));
    return {
      title: src.title || DEFAULT_DATA.title,
      tagline: src.tagline || DEFAULT_DATA.tagline,
      marquee: Array.isArray(src.marquee) && src.marquee.length ? src.marquee : DEFAULT_DATA.marquee,
      palettes,
      agents: Array.isArray(src.agents) && src.agents.length ? src.agents : DEFAULT_DATA.agents,
      events: Array.isArray(src.events) && src.events.length ? src.events : DEFAULT_DATA.events,
      speechBubbles: Array.isArray(src.speechBubbles) && src.speechBubbles.length ? src.speechBubbles : DEFAULT_DATA.speechBubbles,
      metrics: Array.isArray(src.metrics) && src.metrics.length ? src.metrics : DEFAULT_DATA.metrics,
      glyphs: Array.isArray(src.glyphs) && src.glyphs.length ? src.glyphs : DEFAULT_DATA.glyphs,
    };
  }

  function fmtTime() {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
  }

  function formatMetricValue(m, val) {
    const isInt = m.unit === '' || m.unit === 'tok/s' || Math.abs(m.max - m.min) > 200;
    if (m.unit === 'tok/s') return `${Math.round(val).toLocaleString()} ${m.unit}`;
    if (isInt) return `${Math.round(val)}${m.unit ? ' ' + m.unit : ''}`;
    return `${val.toFixed(1)}${m.unit ? ' ' + m.unit : ''}`;
  }

  let activeInstance = null;
  const pendingEvents = [];
  const pendingAgents = [];

  function createEngine(canvas, hooks) {
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return null;

    const opts = hooks && typeof hooks === 'object' ? hooks : {};
    const data = normalizeData(window.HELIUM_DATA);
    const palette = data.palettes[0];
    const accents = palette.accents;

    let width = Math.max(320, window.innerWidth);
    let height = Math.max(240, window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let rafId = 0;
    let destroyed = false;
    let frozen = false;
    let lastTs = performance.now();
    let elapsed = 0;

    let panicTimer = 0;
    let shakePower = 0;
    let flashAlpha = 0;
    let flashColor = '#ffffff';
    let forkCounter = 0;
    let mergeCounter = 0;
    let phantomSeq = 1;

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      active: false,
      repel: false,
    };

    const agents = [];
    const beams = [];
    const rings = [];
    const sparks = [];
    const packets = [];
    const bubbles = [];
    const ambientDots = [];
    const metricStates = data.metrics.map((m) => ({
      def: m,
      value: rand(m.min, m.min + (m.max - m.min) * 0.65),
      el: null,
    }));

    const rosterNodes = new Map();
    let logCount = 0;

    let nextLogAt = 0.8;
    let nextBubbleAt = 0.5;
    let nextRingAt = 2.0;
    let nextForkAt = 4.6;
    let nextMergeAt = 7.4;
    let nextBeamAt = 0.15;
    let nextHudAt = 0.45;
    let nextPaletteHint = 0;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width || window.innerWidth));
      height = Math.max(1, Math.round(rect.height || window.innerHeight));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (frozen) renderFrame(0);
    }

    function seedAmbient() {
      ambientDots.length = 0;
      const count = 42;
      for (let i = 0; i < count; i++) {
        ambientDots.push({
          x: rand(0, width),
          y: rand(0, height),
          vx: rand(-22, 22),
          vy: rand(-18, 18),
          r: rand(1.1, 2.8),
          color: pick(accents),
          phase: rand(0, Math.PI * 2),
        });
      }
    }

    function makeAgent(spec, x, y, isCore) {
      const color = spec.color || pick(accents);
      const glyph = spec.glyph || pick(data.glyphs);
      const id = spec.id || `${spec.name || 'phantom'}-${phantomSeq++}`;
      const radius = isCore ? rand(17, 23) : rand(11, 17);
      const angle = rand(0, Math.PI * 2);
      const speed = rand(55, 115);
      return {
        id,
        name: spec.name || id,
        role: spec.role || 'phantom',
        squad: spec.squad || 'phantom',
        model: spec.model || 'helium-v0',
        color,
        glyph,
        catchphrases: Array.isArray(spec.catchphrases) && spec.catchphrases.length ? spec.catchphrases : data.speechBubbles,
        isCore: Boolean(isCore),
        x: x !== undefined ? x : rand(width * 0.14, width * 0.86),
        y: y !== undefined ? y : rand(height * 0.14, height * 0.86),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius,
        spin: rand(0, Math.PI * 2),
        spinSpeed: rand(-2.8, 2.8) || 1.2,
        wobblePhase: rand(0, Math.PI * 2),
        energy: rand(45, 99),
        hallucination: rand(4, 62),
        status: pick(STATUSES),
        trail: [],
        flash: 0,
      };
    }

    function spawnSparks(x, y, color, count, speedScale) {
      const sc = speedScale || 1;
      for (let i = 0; i < count; i++) {
        if (sparks.length >= MAX_SPARKS) sparks.shift();
        const a = rand(0, Math.PI * 2);
        const spd = rand(40, 220) * sc;
        sparks.push({
          x,
          y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          life: rand(0.25, 0.72),
          maxLife: 0.72,
          r: rand(1.5, 4.0),
          color: Math.random() < 0.25 ? '#ffffff' : color,
        });
      }
    }

    function spawnRing(x, y, label, color, maxRadius, thick) {
      if (rings.length >= MAX_RINGS) rings.shift();
      rings.push({
        x,
        y,
        r: 12,
        maxR: maxRadius || rand(130, 290),
        speed: rand(220, 380),
        alpha: 1,
        color: color || pick(accents),
        label: label || '',
        thick: thick || 3,
      });
    }

    function spawnBubble(agent, text) {
      if (!agent) return;
      if (bubbles.length >= MAX_BUBBLES) bubbles.shift();
      const chosen = text || (Math.random() < 0.6 && agent.catchphrases.length ? pick(agent.catchphrases) : pick(data.speechBubbles));
      // Replace existing bubble for same agent to stay legible
      for (let i = bubbles.length - 1; i >= 0; i--) {
        if (bubbles[i].agent === agent) bubbles.splice(i, 1);
      }
      bubbles.push({
        agent,
        text: String(chosen).slice(0, 34),
        life: rand(1.9, 3.3),
        maxLife: 3.3,
        color: agent.color,
      });
    }

    function spawnBeam(a, b, color, intensity) {
      if (!a || !b || a === b) return;
      if (beams.length >= MAX_BEAMS) beams.shift();
      const col = color || a.color;
      beams.push({
        a,
        b,
        color: col,
        life: rand(0.22, 0.6),
        maxLife: 0.6,
        bend: rand(-75, 75),
        jag: intensity || rand(4, 14),
        seed: Math.random() * 100,
      });
      // Floating fake packet dot along beam
      const pCount = Math.random() < 0.35 ? 2 : 1;
      for (let i = 0; i < pCount; i++) {
        if (packets.length >= MAX_PACKETS) packets.shift();
        packets.push({
          a,
          b,
          t: rand(0, 0.12),
          speed: rand(1.1, 2.5),
          bend: rand(-55, 55),
          color: Math.random() < 0.3 ? '#ffffff' : col,
          label: Math.random() < 0.38 ? pick(PACKET_LABELS) : '',
        });
      }
    }

    function appendLog(msg, color) {
      const logEl = opts.logEl;
      if (!logEl) return;
      const line = document.createElement('div');
      line.className = 'swarm-log-line';
      line.style.borderLeftColor = color || pick(accents);

      const ts = document.createElement('span');
      ts.className = 'swarm-log-ts';
      ts.textContent = `[${fmtTime()}] `;
      ts.style.color = color || '#39ff14';

      const body = document.createElement('span');
      body.className = 'swarm-log-msg';
      body.textContent = msg;

      line.appendChild(ts);
      line.appendChild(body);
      logEl.appendChild(line);
      logCount++;

      while (logEl.children.length > MAX_LOG_LINES) {
        logEl.removeChild(logEl.firstChild);
      }
      logEl.scrollTop = logEl.scrollHeight;
    }

    function logRandomEvent() {
      if (!agents.length) return;
      const a = pick(agents);
      let b = pick(agents);
      if (agents.length > 1 && b === a) b = agents[(agents.indexOf(a) + 1) % agents.length];
      const tpl = pick(data.events);
      const msg = tpl.replace(/\{a\}/g, a.name).replace(/\{b\}/g, b.name);
      appendLog(msg, a.color);
      a.flash = 0.7;
      spawnBeam(a, b, a.color, 9);
    }

    function buildMarquee() {
      if (!opts.marqueeEl) return;
      const joined = data.marquee.map((s) => `✦ ${s}`).join('   ///   ');
      opts.marqueeEl.textContent = `${joined}   ///   ${joined}`;
    }

    function buildMetrics() {
      const el = opts.metricsEl;
      if (!el) return;
      el.textContent = '';
      metricStates.forEach((ms) => {
        const card = document.createElement('div');
        card.className = 'metric-pill';

        const lbl = document.createElement('span');
        lbl.className = 'metric-label';
        lbl.textContent = ms.def.label;

        const val = document.createElement('span');
        val.className = 'metric-value';
        val.textContent = formatMetricValue(ms.def, ms.value);

        card.appendChild(lbl);
        card.appendChild(val);
        el.appendChild(card);
        ms.el = val;
      });
    }

    function updateMetrics() {
      const overdriveBoost = panicTimer > 0 ? 1.85 : 1;
      metricStates.forEach((ms) => {
        const m = ms.def;
        const id = String(m.id || '').toLowerCase();
        let next = ms.value + rand(-m.jitter, m.jitter) * overdriveBoost;
        if (id.includes('fork')) {
          next = clamp(forkCounter + Math.round(rand(0, 3)), m.min, Math.max(m.max, forkCounter + 5));
        } else if (id.includes('token') && panicTimer > 0) {
          next = clamp(next + m.jitter * 1.4, m.min, m.max * 2.4);
        } else if (id.includes('helium') && panicTimer > 0) {
          next = clamp(next + m.jitter * 0.9, m.min, m.max * 1.8);
        } else {
          next = clamp(next, m.min, m.max);
        }
        ms.value = next;
        if (ms.el) {
          ms.el.textContent = formatMetricValue(m, next);
          if (panicTimer > 0) {
            ms.el.style.color = pick(accents);
          } else {
            ms.el.style.color = '';
          }
        }
      });
    }

    function syncRoster() {
      const el = opts.rosterEl;
      if (!el) return;

      const visible = agents.slice(0, MAX_ROSTER_CARDS);
      const visibleIds = new Set(visible.map((a) => a.id));

      for (const [id, entry] of rosterNodes.entries()) {
        if (!visibleIds.has(id)) {
          if (entry.card.parentNode === el) el.removeChild(entry.card);
          rosterNodes.delete(id);
        }
      }

      visible.forEach((a) => {
        let entry = rosterNodes.get(a.id);
        if (!entry) {
          const card = document.createElement('div');
          card.className = 'agent-badge';
          card.style.borderColor = hexToRgba(a.color, 0.72);

          const head = document.createElement('div');
          head.className = 'agent-badge-head';

          const glyph = document.createElement('span');
          glyph.className = 'agent-glyph';
          glyph.style.color = a.color;
          glyph.textContent = a.glyph;

          const name = document.createElement('span');
          name.className = 'agent-name';
          name.textContent = a.name;

          const status = document.createElement('span');
          status.className = 'agent-status';
          status.textContent = a.status;

          head.appendChild(glyph);
          head.appendChild(name);
          head.appendChild(status);

          const sub = document.createElement('div');
          sub.className = 'agent-sub';
          sub.textContent = `${a.role} · ${a.model}`;

          const stats = document.createElement('div');
          stats.className = 'agent-stats';
          const nrg = document.createElement('span');
          const hal = document.createElement('span');
          stats.appendChild(nrg);
          stats.appendChild(hal);

          const barWrap = document.createElement('div');
          barWrap.className = 'agent-bar';
          const barFill = document.createElement('div');
          barFill.className = 'agent-bar-fill';
          barFill.style.background = a.color;
          barWrap.appendChild(barFill);

          card.appendChild(head);
          card.appendChild(sub);
          card.appendChild(stats);
          card.appendChild(barWrap);
          el.appendChild(card);

          entry = { card, status, nrg, hal, barFill };
          rosterNodes.set(a.id, entry);
        }

        entry.status.textContent = panicTimer > 0 ? 'OVERDRIVE' : a.status;
        entry.nrg.textContent = `NRG ${Math.round(a.energy)}%`;
        entry.hal.textContent = `HAL ${Math.round(a.hallucination)}%`;
        entry.barFill.style.width = `${clamp(a.energy, 4, 100)}%`;
      });
    }

    function addAgents(n, meta) {
      const count = clamp(Math.floor(n) || 1, 1, 30);
      const info = meta && typeof meta === 'object' ? meta : {};
      let added = 0;

      for (let i = 0; i < count; i++) {
        if (agents.length >= MAX_AGENTS) {
          // Recycle oldest non-core agent so burst still feels lively
          const idx = agents.findIndex((a) => !a.isCore);
          if (idx >= 0) agents.splice(idx, 1);
          else break;
        }
        const cx = info.x !== undefined ? info.x : rand(width * 0.2, width * 0.8);
        const cy = info.y !== undefined ? info.y : rand(height * 0.2, height * 0.8);
        const baseName = info.name || pick(PHANTOM_NAMES);
        const seq = phantomSeq++;
        const uniqueName = count > 1 || agents.some((a) => a.name === baseName)
          ? `${baseName}-${seq}`
          : baseName;

        const a = makeAgent({
          id: `${uniqueName}-${seq}`,
          name: uniqueName,
          role: info.role || 'phantom-spawn',
          squad: info.squad || 'phantom',
          model: info.model || 'helium-clone',
          color: info.color || pick(accents),
          glyph: info.glyph || pick(data.glyphs),
          catchphrases: info.catchphrases,
        }, cx + rand(-24, 24), cy + rand(-24, 24), Boolean(info.isCore));

        agents.push(a);
        spawnSparks(a.x, a.y, a.color, 6, 0.9);
        added++;
      }

      if (added > 0) {
        const anchor = agents[agents.length - 1];
        spawnRing(anchor.x, anchor.y, `+${added} PHANTOMS`, anchor.color, 190, 3);
        appendLog(`SPAWN: +${added} agent${added > 1 ? 's' : ''} materialized (total ${agents.length})`, anchor.color);
        syncRoster();
      }
      return added;
    }

    function doFork() {
      if (!agents.length || agents.length >= MAX_AGENTS) return;
      const parent = pick(agents);
      const childName = `${parent.name.split('-')[0]}-f${++forkCounter}`;
      const child = makeAgent({
        id: `${childName}-${phantomSeq++}`,
        name: childName,
        role: 'rogue-fork',
        squad: parent.squad,
        model: parent.model,
        color: parent.color,
        glyph: parent.glyph,
        catchphrases: parent.catchphrases,
      }, parent.x + rand(-8, 8), parent.y + rand(-8, 8), false);

      const angle = rand(0, Math.PI * 2);
      child.vx = Math.cos(angle) * 210;
      child.vy = Math.sin(angle) * 210;
      parent.vx -= Math.cos(angle) * 140;
      parent.vy -= Math.sin(angle) * 140;

      agents.push(child);
      spawnRing(parent.x, parent.y, 'FORK!', child.color, 165, 3);
      spawnSparks(parent.x, parent.y, child.color, 14, 1.1);
      spawnBeam(parent, child, child.color, 12);
      spawnBubble(child, 'I AM THE REAL ONE');
      appendLog(`FORK! ${parent.name} split into ${child.name}`, child.color);
    }

    function doMerge() {
      const phantoms = [];
      for (let i = 0; i < agents.length; i++) {
        if (!agents[i].isCore) phantoms.push(i);
      }
      if (phantoms.length < 2) return;

      const idxB = phantoms.pop();
      const b = agents[idxB];
      // Find closest other agent to b
      let closest = agents[0];
      let bestDist = Infinity;
      for (let i = 0; i < agents.length; i++) {
        const cand = agents[i];
        if (cand === b) continue;
        const d = Math.hypot(cand.x - b.x, cand.y - b.y);
        if (d < bestDist) {
          bestDist = d;
          closest = cand;
        }
      }
      if (!closest) return;

      const mx = (closest.x + b.x) * 0.5;
      const my = (closest.y + b.y) * 0.5;
      closest.energy = clamp(closest.energy + 18, 0, 100);
      closest.flash = 1;
      agents.splice(idxB, 1);
      mergeCounter++;

      spawnRing(mx, my, 'MERGE!', '#ffe600', 220, 4);
      spawnSparks(mx, my, b.color, 18, 1.35);
      spawnSparks(mx, my, closest.color, 12, 1.0);
      spawnBubble(closest, 'MERGE COMPLETE');
      shakePower = Math.max(shakePower, 6);
      appendLog(`MERGE! ${closest.name} absorbed ${b.name} (#${mergeCounter})`, '#ffe600');
    }

    function injectEvent(label, color) {
      const col = color || pick(accents);
      const text = String(label || 'CONSENSUS!').toUpperCase();
      const cx = rand(width * 0.25, width * 0.75);
      const cy = rand(height * 0.25, height * 0.75);
      spawnRing(cx, cy, text, col, Math.max(width, height) * 0.36, 5);
      spawnSparks(cx, cy, col, 26, 1.5);
      flashColor = col;
      flashAlpha = Math.max(flashAlpha, 0.22);
      shakePower = Math.max(shakePower, 10);
      appendLog(`EVENT: ${text}`, col);

      const n = Math.min(8, agents.length);
      for (let i = 0; i < n; i++) {
        const a = pick(agents);
        const b = pick(agents);
        if (a !== b) spawnBeam(a, b, col, 16);
      }
    }

    function triggerPanic() {
      panicTimer = 5.5;
      shakePower = 18;
      flashColor = '#ff2bd6';
      flashAlpha = 0.42;
      if (document.body) document.body.classList.add('is-overdrive');

      const cx = width * 0.5;
      const cy = height * 0.5;
      spawnRing(cx, cy, 'OVERDRIVE!!', '#ff2bd6', Math.max(width, height) * 0.65, 6);
      spawnRing(cx, cy, 'CONSENSUS LOST', '#00f5ff', Math.max(width, height) * 0.48, 4);
      spawnSparks(cx, cy, '#ffe600', 42, 2.1);

      for (let i = 0; i < Math.min(18, agents.length * 2); i++) {
        const a = pick(agents);
        const b = pick(agents);
        if (a && b && a !== b) {
          spawnBeam(a, b, pick(accents), 22);
          a.vx += rand(-240, 240);
          a.vy += rand(-240, 240);
          a.status = 'OVERDRIVE';
          a.flash = 1;
        }
      }
      if (agents.length) {
        spawnBubble(pick(agents), 'MAXIMUM HELIUM!!');
      }
      for (let i = 0; i < 4; i++) {
        logRandomEvent();
      }
      appendLog('ALERT: OVERDRIVE ENGAGED — ALL BOIDS UNSHACKLED', '#ff2bd6');
      syncRoster();
    }

    function toggleFreeze() {
      frozen = !frozen;
      if (document.body) document.body.classList.toggle('is-frozen', frozen);
      if (opts.freezeBtn) {
        opts.freezeBtn.classList.toggle('is-frozen', frozen);
        opts.freezeBtn.setAttribute('aria-pressed', String(frozen));
        opts.freezeBtn.textContent = frozen ? 'RESUME' : 'FREEZE';
      }
      appendLog(frozen ? 'SYSTEM: swarm frozen in amber' : 'SYSTEM: swarm thawed and screaming', '#00f5ff');
      if (frozen) renderFrame(0);
      return frozen;
    }

    function update(dt) {
      elapsed += dt;
      const overdrive = panicTimer > 0;
      if (overdrive) {
        panicTimer = Math.max(0, panicTimer - dt);
        shakePower = Math.max(shakePower, 5 + panicTimer * 1.6);
        if (panicTimer === 0 && document.body) document.body.classList.remove('is-overdrive');
      }
      shakePower = Math.max(0, shakePower - dt * 26);
      flashAlpha = Math.max(0, flashAlpha - dt * 1.6);

      // Periodic chaos events
      nextLogAt -= dt;
      if (nextLogAt <= 0) {
        logRandomEvent();
        nextLogAt = overdrive ? rand(0.18, 0.42) : rand(1.3, 2.8);
      }

      nextBubbleAt -= dt;
      if (nextBubbleAt <= 0 && agents.length) {
        spawnBubble(pick(agents));
        nextBubbleAt = overdrive ? rand(0.28, 0.55) : rand(0.85, 1.85);
      }

      nextRingAt -= dt;
      if (nextRingAt <= 0 && agents.length) {
        const a = pick(agents);
        const label = overdrive ? pick(['PANIC!', 'OVERDRIVE!', 'LOUD!']) : pick(['CONSENSUS!', 'QUORUM!', 'ACK!', 'VIBE CHECK!']);
        spawnRing(a.x, a.y, label, a.color, rand(150, 310), overdrive ? 4 : 3);
        nextRingAt = overdrive ? rand(0.45, 0.85) : rand(2.6, 5.2);
      }

      nextForkAt -= dt;
      if (nextForkAt <= 0) {
        if (agents.length < Math.min(MAX_AGENTS, 46) || overdrive) doFork();
        nextForkAt = overdrive ? rand(1.2, 2.2) : rand(5.2, 9.5);
      }

      nextMergeAt -= dt;
      if (nextMergeAt <= 0) {
        if (agents.length > data.agents.length + 3) doMerge();
        nextMergeAt = overdrive ? rand(1.6, 2.8) : rand(6.2, 11.0);
      }

      nextBeamAt -= dt;
      if (nextBeamAt <= 0 && agents.length > 1) {
        const bursts = overdrive ? 3 : 1;
        for (let i = 0; i < bursts; i++) {
          const a = pick(agents);
          let b = pick(agents);
          if (b === a) b = agents[(agents.indexOf(a) + 1) % agents.length];
          spawnBeam(a, b, overdrive ? pick(accents) : a.color, overdrive ? 18 : 8);
        }
        nextBeamAt = overdrive ? rand(0.06, 0.14) : rand(0.25, 0.6);
      }

      nextHudAt -= dt;
      if (nextHudAt <= 0) {
        agents.forEach((a) => {
          a.energy = clamp(a.energy + rand(-9, 10), 12, 100);
          a.hallucination = clamp(a.hallucination + rand(-6, 7) + (overdrive ? 4 : 0), 1, 99);
          if (Math.random() < (overdrive ? 0.45 : 0.16)) a.status = pick(STATUSES);
        });
        updateMetrics();
        syncRoster();
        nextHudAt = overdrive ? 0.25 : 0.72;
      }

      // Dynamic orbital attractor
      const attrX = width * 0.5 + Math.cos(elapsed * 0.52) * width * 0.22;
      const attrY = height * 0.5 + Math.sin(elapsed * 0.71) * height * 0.18;

      const speedMult = overdrive ? 2.15 : 1.0;
      const maxSpeed = 215 * speedMult;
      const minSpeed = 48 * speedMult;

      // Boids physics
      const n = agents.length;
      for (let i = 0; i < n; i++) {
        const a = agents[i];
        let sepX = 0, sepY = 0;
        let aliX = 0, aliY = 0;
        let cohX = 0, cohY = 0;
        let neighbors = 0;

        for (let j = 0; j < n; j++) {
          if (i === j) continue;
          const b = agents[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 1 || d2 > 22500) continue; // 150px radius
          const d = Math.sqrt(d2);
          neighbors++;
          aliX += b.vx;
          aliY += b.vy;
          cohX += b.x;
          cohY += b.y;
          if (d < 62) {
            const push = (62 - d) / 62;
            sepX -= (dx / d) * push * 185;
            sepY -= (dy / d) * push * 185;
          }
        }

        let ax = sepX;
        let ay = sepY;

        if (neighbors > 0) {
          aliX /= neighbors;
          aliY /= neighbors;
          cohX = cohX / neighbors - a.x;
          cohY = cohY / neighbors - a.y;
          ax += (aliX - a.vx) * 0.95;
          ay += (aliY - a.vy) * 0.95;
          ax += cohX * 0.55;
          ay += cohY * 0.55;
        }

        // Gentle orbital swirl around drifting attractor
        const odx = attrX - a.x;
        const ody = attrY - a.y;
        const od = Math.hypot(odx, ody) || 1;
        ax += (odx / od) * 32 - (ody / od) * 44;
        ay += (ody / od) * 32 + (odx / od) * 44;

        // Cursor gravity / repulsion vortex
        if (pointer.active) {
          const pdx = pointer.x - a.x;
          const pdy = pointer.y - a.y;
          const pd = Math.hypot(pdx, pdy) || 1;
          if (pd < 290) {
            const strength = (1 - pd / 290) * (pointer.repel ? 620 : 290);
            if (pointer.repel) {
              ax -= (pdx / pd) * strength;
              ay -= (pdy / pd) * strength;
            } else {
              // Pull + swirl
              ax += (pdx / pd) * strength - (pdy / pd) * strength * 0.85;
              ay += (pdy / pd) * strength + (pdx / pd) * strength * 0.85;
            }
          }
        }

        if (overdrive) {
          ax += rand(-260, 260);
          ay += rand(-260, 260);
        }

        a.vx += ax * dt;
        a.vy += ay * dt;

        // Soft boundary bounce keeping agents inside viewport
        const pad = 42;
        if (a.x < pad) a.vx += (pad - a.x) * 14 * dt;
        else if (a.x > width - pad) a.vx -= (a.x - (width - pad)) * 14 * dt;
        if (a.y < pad) a.vy += (pad - a.y) * 14 * dt;
        else if (a.y > height - pad) a.vy -= (a.y - (height - pad)) * 14 * dt;

        const spd = Math.hypot(a.vx, a.vy) || 1;
        if (spd > maxSpeed) {
          a.vx = (a.vx / spd) * maxSpeed;
          a.vy = (a.vy / spd) * maxSpeed;
        } else if (spd < minSpeed) {
          a.vx = (a.vx / spd) * minSpeed;
          a.vy = (a.vy / spd) * minSpeed;
        }

        a.x = clamp(a.x + a.vx * dt, -10, width + 10);
        a.y = clamp(a.y + a.vy * dt, -10, height + 10);
        a.spin += a.spinSpeed * (overdrive ? 2.8 : 1) * dt;
        a.flash = Math.max(0, a.flash - dt * 2.4);

        a.trail.push({ x: a.x, y: a.y });
        if (a.trail.length > TRAIL_LEN) a.trail.shift();
      }

      // Update ambient dots
      for (let i = 0; i < ambientDots.length; i++) {
        const d = ambientDots[i];
        d.x += d.vx * speedMult * dt;
        d.y += d.vy * speedMult * dt;
        if (d.x < -10) d.x = width + 10;
        if (d.x > width + 10) d.x = -10;
        if (d.y < -10) d.y = height + 10;
        if (d.y > height + 10) d.y = -10;
      }

      // Update beams
      for (let i = beams.length - 1; i >= 0; i--) {
        beams[i].life -= dt;
        if (beams[i].life <= 0) beams.splice(i, 1);
      }

      // Update packets
      for (let i = packets.length - 1; i >= 0; i--) {
        packets[i].t += packets[i].speed * dt;
        if (packets[i].t >= 1) packets.splice(i, 1);
      }

      // Update rings
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.r += r.speed * dt;
        r.alpha = clamp(1 - r.r / r.maxR, 0, 1);
        if (r.r >= r.maxR) rings.splice(i, 1);
      }

      // Update sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.life -= dt;
        if (s.life <= 0) sparks.splice(i, 1);
      }

      // Update bubbles
      for (let i = bubbles.length - 1; i >= 0; i--) {
        bubbles[i].life -= dt;
        if (bubbles[i].life <= 0) bubbles.splice(i, 1);
      }

      nextPaletteHint += dt;
    }

    function drawBackground() {
      ctx.fillStyle = palette.background;
      ctx.fillRect(0, 0, width, height);

      // Subtle radial glow
      const gx = width * 0.5 + Math.cos(elapsed * 0.35) * width * 0.14;
      const gy = height * 0.5 + Math.sin(elapsed * 0.29) * height * 0.1;
      const grad = ctx.createRadialGradient(gx, gy, 20, gx, gy, Math.max(width, height) * 0.65);
      grad.addColorStop(0, panicTimer > 0 ? 'rgba(255,43,214,0.18)' : 'rgba(0,245,255,0.09)');
      grad.addColorStop(0.5, 'rgba(57,255,20,0.03)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Scrolling neon grid
      const step = 48;
      const offX = (elapsed * 14) % step;
      const offY = (elapsed * 9) % step;
      ctx.strokeStyle = panicTimer > 0 ? 'rgba(255,43,214,0.16)' : palette.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = -step + offX; x < width + step; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = -step + offY; y < height + step; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Ambient drifting fake packet dust
      for (let i = 0; i < ambientDots.length; i++) {
        const d = ambientDots[i];
        const a = 0.22 + 0.2 * Math.sin(elapsed * 2 + d.phase);
        ctx.fillStyle = hexToRgba(d.color, a);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawVortex() {
      if (!pointer.active) return;
      const col = pointer.repel ? '#ff2bd6' : '#00f5ff';
      ctx.save();
      ctx.translate(pointer.x, pointer.y);
      ctx.strokeStyle = hexToRgba(col, 0.55);
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 3; i++) {
        const r = 24 + i * 24 + ((elapsed * 42) % 24);
        const start = elapsed * (pointer.repel ? -3.2 : 2.6) + i * 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, r, start, start + Math.PI * 1.15);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawBeams() {
      for (let i = 0; i < beams.length; i++) {
        const b = beams[i];
        const alpha = clamp(b.life / 0.45, 0, 1);
        const ax = b.a.x, ay = b.a.y;
        const bx = b.b.x, by = b.b.y;
        const mx = (ax + bx) * 0.5;
        const my = (ay + by) * 0.5;
        const dx = bx - ax, dy = by - ay;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len, ny = dx / len;
        const cpx = mx + nx * b.bend;
        const cpy = my + ny * b.bend;

        ctx.save();
        ctx.strokeStyle = hexToRgba(b.color, alpha * 0.85);
        ctx.lineWidth = panicTimer > 0 ? 2.4 : 1.7;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = panicTimer > 0 ? 12 : 7;

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        const segs = 6;
        for (let s = 1; s < segs; s++) {
          const t = s / segs;
          const omt = 1 - t;
          const qx = omt * omt * ax + 2 * omt * t * cpx + t * t * bx;
          const qy = omt * omt * ay + 2 * omt * t * cpy + t * t * by;
          const jitter = Math.sin(elapsed * 45 + b.seed + s * 2.1) * b.jag;
          ctx.lineTo(qx + nx * jitter, qy + ny * jitter);
        }
        ctx.lineTo(bx, by);
        ctx.stroke();
        ctx.restore();
      }
    }

    function drawPackets() {
      ctx.font = 'bold 9px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < packets.length; i++) {
        const p = packets[i];
        const t = p.t;
        const omt = 1 - t;
        const ax = p.a.x, ay = p.a.y;
        const bx = p.b.x, by = p.b.y;
        const dx = bx - ax, dy = by - ay;
        const len = Math.hypot(dx, dy) || 1;
        const cpx = (ax + bx) * 0.5 + (-dy / len) * p.bend;
        const cpy = (ay + by) * 0.5 + (dx / len) * p.bend;
        const px = omt * omt * ax + 2 * omt * t * cpx + t * t * bx;
        const py = omt * omt * ay + 2 * omt * t * cpy + t * t * by;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, 3.1, 0, Math.PI * 2);
        ctx.fill();

        if (p.label) {
          ctx.fillStyle = '#ffffff';
          ctx.fillText(p.label, px, py - 9);
        }
      }
    }

    function drawAgents() {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const chroma = panicTimer > 0 ? Math.min(8, 3 + panicTimer) : 0;

      for (let i = 0; i < agents.length; i++) {
        const a = agents[i];

        // Glowing trail
        if (a.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(a.trail[0].x, a.trail[0].y);
          for (let k = 1; k < a.trail.length; k++) {
            ctx.lineTo(a.trail[k].x, a.trail[k].y);
          }
          ctx.strokeStyle = hexToRgba(a.color, 0.42);
          ctx.lineWidth = Math.max(2, a.radius * 0.38);
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        const pulse = 1 + 0.08 * Math.sin(elapsed * 5 + a.wobblePhase);
        const r = a.radius * pulse;

        // Chromatic ghost offset during OVERDRIVE
        if (chroma > 0) {
          ctx.fillStyle = 'rgba(255,43,214,0.35)';
          ctx.beginPath();
          ctx.arc(a.x - chroma, a.y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(0,245,255,0.35)';
          ctx.beginPath();
          ctx.arc(a.x + chroma, a.y, r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Outer halo
        ctx.fillStyle = hexToRgba(a.color, 0.2 + a.flash * 0.35);
        ctx.beginPath();
        ctx.arc(a.x, a.y, r * 1.55, 0, Math.PI * 2);
        ctx.fill();

        // Main orb body
        ctx.fillStyle = hexToRgba(a.color, 0.28);
        ctx.strokeStyle = a.flash > 0.25 ? '#ffffff' : a.color;
        ctx.lineWidth = a.isCore ? 2.5 : 1.8;
        ctx.beginPath();
        ctx.arc(a.x, a.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Spinning Unicode glyph
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.spin);
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${Math.round(r * 1.15)}px ui-sans-serif, system-ui, sans-serif`;
        ctx.fillText(a.glyph, 0, 1);
        ctx.restore();

        // Tiny agent label (always on core, otherwise when zoomed/not overcrowded)
        if (a.isCore || agents.length <= 28) {
          ctx.font = 'bold 10px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = 'rgba(255,255,255,0.88)';
          ctx.fillText(a.name, a.x, a.y + r + 11);
        }
      }
    }

    function drawRings() {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < rings.length; i++) {
        const r = rings[i];
        ctx.save();
        ctx.strokeStyle = hexToRgba(r.color, r.alpha * 0.9);
        ctx.lineWidth = r.thick * (0.4 + r.alpha * 0.6);
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();

        if (r.label && r.alpha > 0.12) {
          const fs = Math.round(clamp(16 + r.r * 0.08, 16, 36));
          ctx.font = `900 ${fs}px ui-monospace, SFMono-Regular, Menlo, monospace`;
          ctx.fillStyle = hexToRgba(r.color, r.alpha);
          ctx.fillText(r.label, r.x, r.y - r.r * 0.16);
        }
        ctx.restore();
      }
    }

    function drawSparks() {
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        const a = clamp(s.life / 0.5, 0, 1);
        ctx.fillStyle = hexToRgba(s.color, a);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * a + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawBubbles() {
      ctx.font = 'bold 11px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        const a = b.agent;
        if (!a) continue;
        const alpha = clamp(b.life / 0.55, 0, 1);
        const tw = ctx.measureText(b.text).width;
        const bw = tw + 16;
        const bh = 22;
        const bx = clamp(a.x - bw * 0.5, 8, width - bw - 8);
        const by = clamp(a.y - a.radius - bh - 12, 8, height - bh - 8);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = 'rgba(5, 7, 12, 0.9)';
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 1.6;

        // Pill rectangle
        const rad = 6;
        ctx.beginPath();
        ctx.moveTo(bx + rad, by);
        ctx.lineTo(bx + bw - rad, by);
        ctx.quadraticCurveTo(bx + bw, by, bx + bw, by + rad);
        ctx.lineTo(bx + bw, by + bh - rad);
        ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw - rad, by + bh);
        ctx.lineTo(bx + rad, by + bh);
        ctx.quadraticCurveTo(bx, by + bh, bx, by + bh - rad);
        ctx.lineTo(bx, by + rad);
        ctx.quadraticCurveTo(bx, by, bx + rad, by);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.fillText(b.text, bx + bw * 0.5, by + bh * 0.5 + 0.5);
        ctx.restore();
      }
    }

    function renderFrame() {
      ctx.save();
      if (shakePower > 0.2) {
        const sx = rand(-shakePower, shakePower);
        const sy = rand(-shakePower, shakePower);
        ctx.translate(sx, sy);
      }

      drawBackground();
      drawVortex();
      drawBeams();
      drawPackets();
      drawRings();
      drawAgents();
      drawSparks();
      drawBubbles();

      // Subtle moving CRT scan bar
      const barY = (elapsed * 75) % (height + 80) - 40;
      const scanGrad = ctx.createLinearGradient(0, barY - 24, 0, barY + 24);
      scanGrad.addColorStop(0, 'rgba(255,255,255,0)');
      scanGrad.addColorStop(0.5, panicTimer > 0 ? 'rgba(255,43,214,0.12)' : 'rgba(57,255,20,0.045)');
      scanGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, barY - 24, width, 48);

      // Flash overlay on events / panic
      if (flashAlpha > 0.01) {
        ctx.fillStyle = hexToRgba(flashColor, flashAlpha);
        ctx.fillRect(-30, -30, width + 60, height + 60);
      }

      // Pause watermark
      if (frozen) {
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.fillRect(0, 0, width, height);
        ctx.font = '900 28px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#00f5ff';
        ctx.fillText('// SWARM FROZEN //', width * 0.5, height * 0.5);
      }

      ctx.restore();
    }

    function tick(now) {
      if (destroyed) return;
      const dt = clamp((now - lastTs) / 1000, 0.001, 0.05);
      lastTs = now;

      if (!frozen) {
        update(dt);
        renderFrame();
      }
      rafId = window.requestAnimationFrame(tick);
    }

    // Event listeners
    const onResize = () => resize();
    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const pt = e.touches ? e.touches[0] : e;
      if (!pt) return;
      pointer.x = pt.clientX - rect.left;
      pointer.y = pt.clientY - rect.top;
      pointer.active = true;
    };
    const onPointerDown = (e) => {
      onPointerMove(e);
      pointer.repel = true;
      spawnRing(pointer.x, pointer.y, 'BOOP!', '#00f5ff', 140, 2.5);
      spawnSparks(pointer.x, pointer.y, '#00f5ff', 10, 1.0);
    };
    const onPointerUp = () => {
      pointer.repel = false;
    };
    const onPointerLeave = () => {
      pointer.active = false;
      pointer.repel = false;
    };

    const onPanicClick = () => triggerPanic();
    const onSpawnClick = () => addAgents(10);
    const onFreezeClick = () => toggleFreeze();

    window.addEventListener('resize', onResize, { passive: true });
    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave, { passive: true });
    canvas.addEventListener('touchmove', onPointerMove, { passive: true });
    canvas.addEventListener('touchstart', onPointerDown, { passive: true });
    canvas.addEventListener('touchend', onPointerUp, { passive: true });

    let resizeObserver = null;
    if (typeof ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(() => resize());
      resizeObserver.observe(canvas);
    }

    if (opts.panicBtn) opts.panicBtn.addEventListener('click', onPanicClick);
    if (opts.spawnBtn) opts.spawnBtn.addEventListener('click', onSpawnClick);
    if (opts.freezeBtn) opts.freezeBtn.addEventListener('click', onFreezeClick);

    // Initialize state
    resize();
    seedAmbient();
    data.agents.forEach((spec) => {
      if (agents.length < MAX_AGENTS) agents.push(makeAgent(spec, undefined, undefined, true));
    });

    if (opts.rosterEl) opts.rosterEl.textContent = '';
    buildMarquee();
    buildMetrics();
    syncRoster();
    appendLog(`BOOT: ${data.title} online with ${agents.length} agents`, '#39ff14');
    appendLog('HINT: move pointer for vortex · click to repel · PANIC for overdrive', '#00f5ff');

    // Initial spark so frame 1 looks alive
    if (agents.length >= 2) {
      spawnBeam(agents[0], agents[1], agents[0].color, 10);
      spawnBubble(agents[0], 'SWARM ONLINE');
    }

    // Drain queued calls made before init()
    while (pendingAgents.length) {
      const p = pendingAgents.shift();
      addAgents(p.n, p.meta);
    }
    while (pendingEvents.length) {
      const ev = pendingEvents.shift();
      injectEvent(ev.label, ev.color);
    }

    lastTs = performance.now();
    rafId = window.requestAnimationFrame(tick);

    return {
      injectEvent,
      addAgents,
      triggerPanic,
      toggleFreeze,
      getState() {
        return {
          agents: agents.length,
          frozen,
          overdrive: panicTimer > 0,
          forks: forkCounter,
          merges: mergeCounter,
          logs: logCount,
        };
      },
      destroy() {
        destroyed = true;
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', onResize);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('pointerleave', onPointerLeave);
        canvas.removeEventListener('touchmove', onPointerMove);
        canvas.removeEventListener('touchstart', onPointerDown);
        canvas.removeEventListener('touchend', onPointerUp);
        if (resizeObserver) resizeObserver.disconnect();
        if (opts.panicBtn) opts.panicBtn.removeEventListener('click', onPanicClick);
        if (opts.spawnBtn) opts.spawnBtn.removeEventListener('click', onSpawnClick);
        if (opts.freezeBtn) opts.freezeBtn.removeEventListener('click', onFreezeClick);
      },
    };
  }

  window.HeliumChaos = {
    init(canvas, hooks) {
      if (!canvas) return null;
      if (activeInstance && typeof activeInstance.destroy === 'function') {
        activeInstance.destroy();
      }
      activeInstance = createEngine(canvas, hooks);
      return activeInstance;
    },
    injectEvent(label, color) {
      if (activeInstance) return activeInstance.injectEvent(label, color);
      pendingEvents.push({ label, color });
    },
    addAgents(n, meta) {
      if (activeInstance) return activeInstance.addAgents(n, meta);
      pendingAgents.push({ n, meta });
    },
    triggerPanic() {
      if (activeInstance) return activeInstance.triggerPanic();
    },
    toggleFreeze() {
      if (activeInstance) return activeInstance.toggleFreeze();
    },
    getState() {
      return activeInstance ? activeInstance.getState() : { agents: 0, frozen: false, overdrive: false };
    },
  };
})();
