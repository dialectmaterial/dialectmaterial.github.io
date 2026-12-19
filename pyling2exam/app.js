// pyling2.exam interactive app controller

(function () {
  const STORAGE_KEY = 'pyling2_exam_state_v1';
  const THEME_KEY = 'pyling2_exam_theme_v1';

  const defaultState = {
    mastered: {},   // { qid: true }
    missed: {},     // { qid: true }
    planDone: {},   // { itemId: true }
    selectedNode: 'ch07',
    tierFilter: 'all' // 'all' | 1 | 2 | 3
  };

  let state = loadState();
  let currentTab = 'quiz';
  let activeSession = null; // { title, queue: [...], idx, score, answered, selectedOpt, showHint, revealed, graded }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return Object.assign(structuredClone(defaultState), JSON.parse(raw));
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.setTheme === theme);
    });
  }

  function initTheme() {
    let saved = 'last-horizon';
    try { saved = localStorage.getItem(THEME_KEY) || 'last-horizon'; } catch {}
    applyTheme(saved);
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function fmtInline(str) {
    // Render inline `code` safely
    return esc(str).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getFilteredQuestions(list) {
    if (state.tierFilter === 'all') return list;
    return list.filter(q => q.tier === state.tierFilter);
  }

  function tierLabel(t) {
    if (t === 1) return 'Tier 1 · WHY & Basics';
    if (t === 2) return 'Tier 2 · Trace & Traps';
    return 'Tier 3 · Write on Paper';
  }

  // ==================== SESSION LOGIC ====================
  function startSession(title, questions, doShuffle = false) {
    if (!questions.length) {
      alert('No questions match this selection yet!');
      return;
    }
    activeSession = {
      title,
      queue: doShuffle ? shuffle(questions) : questions.slice(),
      idx: 0,
      correctCount: 0,
      answered: false,
      selectedOpt: null,
      showHint: false,
      revealed: false,
      isRight: null
    };
    currentTab = 'quiz';
    syncTabs();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function answerMC(optIdx) {
    if (!activeSession || activeSession.answered) return;
    const q = activeSession.queue[activeSession.idx];
    const ok = optIdx === q.answer;
    activeSession.answered = true;
    activeSession.selectedOpt = optIdx;
    activeSession.revealed = true;
    activeSession.isRight = ok;
    if (ok) {
      activeSession.correctCount++;
      state.mastered[q.id] = true;
      delete state.missed[q.id];
    } else {
      state.missed[q.id] = true;
      delete state.mastered[q.id];
    }
    saveState();
    render();
  }

  function revealPaper() {
    if (!activeSession || activeSession.revealed) return;
    activeSession.revealed = true;
    render();
  }

  function gradePaper(ok) {
    if (!activeSession || activeSession.answered) return;
    const q = activeSession.queue[activeSession.idx];
    activeSession.answered = true;
    activeSession.isRight = ok;
    if (ok) {
      activeSession.correctCount++;
      state.mastered[q.id] = true;
      delete state.missed[q.id];
    } else {
      state.missed[q.id] = true;
      delete state.mastered[q.id];
    }
    saveState();
    nextQuestion();
  }

  function nextQuestion() {
    if (!activeSession) return;
    activeSession.idx++;
    activeSession.answered = false;
    activeSession.selectedOpt = null;
    activeSession.showHint = false;
    activeSession.revealed = false;
    activeSession.isRight = null;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== RENDERING ====================
  function syncTabs() {
    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.tab === currentTab);
    });
  }

  function render() {
    const view = document.getElementById('view');
    document.getElementById('totalCount').textContent = `${window.PYLING2_QUESTIONS.length} questions`;

    if (currentTab === 'quiz') {
      if (activeSession) renderQuizRunner(view);
      else renderQuizHome(view);
    } else if (currentTab === 'map') {
      renderVisualMap(view);
    } else if (currentTab === 'plan') {
      renderStudyPlan(view);
    } else if (currentTab === 'ref') {
      renderRef(view);
    }
  }

  function renderQuizHome(view) {
    const allQ = window.PYLING2_QUESTIONS;
    const missedQ = allQ.filter(q => state.missed[q.id]);
    const bigQ = allQ.filter(q => q.bigReview);
    const filteredAll = getFilteredQuestions(allQ);
    const masteredTotal = Object.keys(state.mastered).length;

    const chRows = window.PYLING2_CHAPTERS.map(ch => {
      const qs = getFilteredQuestions(allQ.filter(q => q.ch === ch.id));
      const allChQs = allQ.filter(q => q.ch === ch.id);
      const done = allChQs.filter(q => state.mastered[q.id]).length;
      const pct = allChQs.length ? Math.round((done / allChQs.length) * 100) : 0;
      return `
        <button class="ch-row" data-start-ch="${ch.id}">
          <span class="ch-num">${esc(ch.num)}</span>
          <span class="ch-info">
            <span class="ch-name">${esc(ch.title)}</span>
            <span class="ch-why">why: ${esc(ch.why)}</span>
          </span>
          <span class="ch-meta">
            <span>${qs.length} q</span>
            <span class="ch-bar" title="${done}/${allChQs.length} mastered"><span class="ch-bar-fill" style="width:${pct}%"></span></span>
          </span>
        </button>
      `;
    }).join('');

    view.innerHTML = `
      <div class="mode-grid">
        <button class="mode-card" id="btnMissed">
          <div class="mode-card-top">
            <span class="mode-title">Missed questions</span>
            <span class="mode-badge ${missedQ.length ? 'err' : ''}">${missedQ.length} q</span>
          </div>
          <div class="mode-desc">Questions you got wrong collect here until you nail them.</div>
        </button>
        <button class="mode-card" id="btnBigReview">
          <div class="mode-card-top">
            <span class="mode-title">Big review</span>
            <span class="mode-badge">25 q</span>
          </div>
          <div class="mode-desc">25 high-yield pen-on-paper exam questions drawn from all 15 chapters.</div>
        </button>
        <button class="mode-card" id="btnEverything">
          <div class="mode-card-top">
            <span class="mode-title">Everything</span>
            <span class="mode-badge">${filteredAll.length} q</span>
          </div>
          <div class="mode-desc">All matching questions shuffled (MC + trace + write on paper).</div>
        </button>
        <button class="mode-card" id="btnUnfinished">
          <div class="mode-card-top">
            <span class="mode-title">Focus: Ch. 14 &amp; Ch. 15</span>
            <span class="mode-badge">14 q</span>
          </div>
          <div class="mode-desc">Your 2 unfinished Pensum chapters: Generators, yield, Big-O &amp; W13 OOP.</div>
        </button>
      </div>

      <div class="filter-bar">
        <div class="filter-group">
          <span class="filter-label">DIFFICULTY RAMP:</span>
          <button class="pill-btn ${state.tierFilter === 'all' ? 'active' : ''}" data-tier="all">All Tiers</button>
          <button class="pill-btn ${state.tierFilter === 1 ? 'active' : ''}" data-tier="1">Tier 1 · WHY</button>
          <button class="pill-btn ${state.tierFilter === 2 ? 'active' : ''}" data-tier="2">Tier 2 · Trace/Traps</button>
          <button class="pill-btn ${state.tierFilter === 3 ? 'active' : ''}" data-tier="3">Tier 3 · Pen-on-Paper</button>
        </div>
        <div class="filter-group">
          <span class="filter-label">MASTERED: ${masteredTotal}/${allQ.length}</span>
          <button class="pill-btn" id="btnReset">Reset</button>
        </div>
      </div>

      <div class="sec-label">
        <span>By chapter (Workbook Ch. 01–15 + W13 OOP)</span>
        <span>Part I: CLI (01–06) · Part II: Python (07–15)</span>
      </div>
      <div class="ch-list">${chRows}</div>
    `;

    document.getElementById('btnMissed').onclick = () => {
      if (!missedQ.length) { alert('Zero missed questions right now — nice!'); return; }
      startSession('Missed Questions', missedQ, true);
    };
    document.getElementById('btnBigReview').onclick = () => startSession('Big Review (25 Key Exam Qs)', shuffle(bigQ).slice(0, 25), false);
    document.getElementById('btnEverything').onclick = () => startSession('Everything (Shuffled)', filteredAll, true);
    document.getElementById('btnUnfinished').onclick = () => {
      const qs = allQ.filter(q => q.ch === 'ch14' || q.ch === 'ch15');
      startSession('Ch. 14 & 15 · Generators, Big-O & W13 OOP', qs, false);
    };
    document.getElementById('btnReset').onclick = () => {
      if (confirm('Reset all quiz mastery & missed history?')) {
        state.mastered = {};
        state.missed = {};
        saveState();
        render();
      }
    };

    view.querySelectorAll('[data-tier]').forEach(btn => {
      btn.onclick = () => {
        const val = btn.dataset.tier;
        state.tierFilter = val === 'all' ? 'all' : Number(val);
        saveState();
        render();
      };
    });

    view.querySelectorAll('[data-start-ch]').forEach(btn => {
      btn.onclick = () => {
        const chId = btn.dataset.startCh;
        const ch = window.PYLING2_CHAPTERS.find(c => c.id === chId);
        const qs = getFilteredQuestions(allQ.filter(q => q.ch === chId));
        startSession(`${ch.num} · ${ch.title}`, qs, false);
      };
    });
  }

  function renderQuizRunner(view) {
    const s = activeSession;
    if (s.idx >= s.queue.length) {
      const pct = Math.round((s.correctCount / s.queue.length) * 100);
      const missedCount = Object.keys(state.missed).length;
      view.innerHTML = `
        <div class="summary-box">
          <div class="mono" style="color:var(--fg-muted);font-size:0.8rem;">SESSION COMPLETE // ${esc(s.title)}</div>
          <div class="summary-score">${s.correctCount} / ${s.queue.length} (${pct}%)</div>
          <p style="color:var(--fg-soft);margin-bottom:16px;">
            ${missedCount ? `You currently have <strong>${missedCount}</strong> question(s) queued in Missed Questions.` : 'Zero missed questions left — clean sweep!'}
          </p>
          <div class="btn-row" style="justify-content:center;">
            <button class="btn primary" id="btnDoneHome">← Back to chapters</button>
            <button class="btn" id="btnRetry">Retry set</button>
          </div>
        </div>
      `;
      document.getElementById('btnDoneHome').onclick = () => { activeSession = null; render(); };
      document.getElementById('btnRetry').onclick = () => startSession(s.title, s.queue, true);
      return;
    }

    const q = s.queue[s.idx];
    const ch = window.PYLING2_CHAPTERS.find(c => c.id === q.ch);
    const progressPct = Math.round(((s.idx) / s.queue.length) * 100);

    let interactionHtml = '';
    if (q.type === 'mc') {
      interactionHtml = `
        <div class="mc-list">
          ${q.options.map((opt, i) => {
            let cls = 'mc-opt';
            if (s.answered) {
              if (i === q.answer) cls += ' correct';
              else if (i === s.selectedOpt) cls += ' wrong';
            }
            return `
              <button class="${cls}" data-opt="${i}" ${s.answered ? 'disabled' : ''}>
                <span class="mc-key">${i + 1}</span>
                <span>${fmtInline(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else {
      interactionHtml = `
        <textarea class="scratchpad" id="paperPad" placeholder="Optional scratchpad — or write on actual paper (just like Monday's exam!), then hit Reveal Answer..."></textarea>
        <div class="btn-row">
          ${!s.revealed ? `<button class="btn primary" id="btnReveal">Reveal Model Answer [Space]</button>` : ''}
          ${q.hint && !s.showHint && !s.revealed ? `<button class="btn" id="btnHint">Hint [H]</button>` : ''}
        </div>
        ${s.showHint && !s.revealed ? `<div class="hint-box"><strong class="mono">HINT:</strong> ${fmtInline(q.hint)}</div>` : ''}
      `;
    }

    let explainHtml = '';
    if (s.revealed) {
      const verdict = q.type === 'mc'
        ? (s.isRight ? 'CORRECT' : 'MISSED — ADDED TO MISSED QUESTIONS')
        : 'MODEL ANSWER — COMPARE AGAINST YOUR PAPER';
      explainHtml = `
        <div class="explain-box ${s.isRight === false ? 'is-wrong' : ''}">
          <div class="explain-label">${verdict}</div>
          ${q.type === 'paper' ? `<pre class="explain-answer">${esc(q.modelAnswer)}</pre>` : ''}
          <p class="explain-why"><strong>WHY / HOW:</strong> ${fmtInline(q.why)}</p>
          <div class="btn-row">
            ${q.type === 'mc'
              ? `<button class="btn primary" id="btnNext">Next Question [Enter →]</button>`
              : `<button class="btn ok" id="btnGotIt">✓ Got it (logic right!)</button>
                 <button class="btn err" id="btnMissedIt">✗ Missed — add to review</button>`
            }
          </div>
        </div>
      `;
    }

    view.innerHTML = `
      <div class="quiz-head">
        <button class="back-btn" id="btnBack">← Chapters</button>
        <div class="mono" style="font-size:0.8rem;color:var(--fg-muted);">
          ${esc(s.title)} · <strong>${s.idx + 1} / ${s.queue.length}</strong>
        </div>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${progressPct}%"></div></div>

      <div class="q-card">
        <div class="q-tags">
          <span class="q-tag accent">${esc(ch.num)}</span>
          <span class="q-tag">${esc(q.ref)}</span>
          <span class="q-tag warn">${esc(tierLabel(q.tier))}</span>
          <span class="q-tag">${q.type === 'mc' ? 'Multiple Choice' : 'Pen-on-Paper'}</span>
          ${q.bigReview ? '<span class="q-tag ok">Big Review ★</span>' : ''}
        </div>

        <p class="q-prompt">${fmtInline(q.prompt)}</p>
        ${q.code ? `<pre class="q-code">${esc(q.code)}</pre>` : ''}

        ${interactionHtml}
        ${explainHtml}

        <div class="kbd-hint">
          keys: ${q.type === 'mc' ? '[1–4] pick option · [Enter] next' : '[H] hint · [Space] reveal'} · [Esc] back
        </div>
      </div>
    `;

    document.getElementById('btnBack').onclick = () => { activeSession = null; render(); };

    view.querySelectorAll('[data-opt]').forEach(btn => {
      btn.onclick = () => answerMC(Number(btn.dataset.opt));
    });

    const btnReveal = document.getElementById('btnReveal');
    if (btnReveal) btnReveal.onclick = revealPaper;

    const btnHint = document.getElementById('btnHint');
    if (btnHint) btnHint.onclick = () => { activeSession.showHint = true; render(); };

    const btnNext = document.getElementById('btnNext');
    if (btnNext) btnNext.onclick = nextQuestion;

    const btnGotIt = document.getElementById('btnGotIt');
    if (btnGotIt) btnGotIt.onclick = () => gradePaper(true);

    const btnMissedIt = document.getElementById('btnMissedIt');
    if (btnMissedIt) btnMissedIt.onclick = () => gradePaper(false);
  }

  // ==================== VISUAL MAP ====================
  // Chapters run down the page; arcs in the left gutter join chapters the workbook links
  // (like a dependency parse). Selecting a chapter lights up its arcs and lists why each exists.
  let mapResizeHandler = null;

  function renderVisualMap(view) {
    const layers = window.PYLING2_MAP_LAYERS;
    const allNodes = layers.flatMap(l => l.nodes);
    const links = window.PYLING2_MAP_LINKS || [];
    const redo = window.PYLING2_MAP_REDO || {};
    const sel = allNodes.find(n => n.id === state.selectedNode) || allNodes[0];
    const nodeById = Object.fromEntries(allNodes.map(n => [n.id, n]));
    const linksOf = id => links.filter(l => l.a === id || l.b === id)
      .map(l => ({ ...l, other: l.a === id ? l.b : l.a }))
      .sort((x, y) => x.other.localeCompare(y.other));
    const neighbours = new Set(linksOf(sel.id).map(l => l.other));

    const mastery = id => {
      const qs = window.PYLING2_QUESTIONS.filter(q => q.ch === id);
      const done = qs.filter(q => state.mastered[q.id]).length;
      return { done, total: qs.length, pct: qs.length ? Math.round(100 * done / qs.length) : 0 };
    };
    const shortName = n => n.label.replace(/^Ch\.\s*\d+\s*·\s*/, '');
    const layerName = l => l.layer.replace(/^LAYER\s*(\d+)\s*\/\/\s*/, '$1 · ').replace(/\s*\(.*\)\s*$/, '');

    const rowsHtml = layers.map(layer => `
      <div class="arc-layer">${esc(layerName(layer))}</div>
      ${layer.nodes.map(n => {
        const m = mastery(n.id);
        const cls = n.id === sel.id ? 'selected' : neighbours.has(n.id) ? 'linked' : '';
        return `
          <button class="arc-row ${cls}" data-node="${n.id}" title="${m.done}/${m.total} questions mastered">
            <span class="arc-dot" aria-hidden="true"></span>
            <span class="arc-num">${esc(n.id.slice(2))}</span>
            <span class="arc-name">${esc(shortName(n))}</span>
            <span class="arc-meter" aria-label="${m.pct}% mastered"><span style="width:${m.pct}%"></span></span>
          </button>`;
      }).join('')}
    `).join('');

    const m = mastery(sel.id);
    const selLinks = linksOf(sel.id);
    const linkItems = selLinks.map(l => `
      <li>
        <button class="link-target" data-node="${l.other}">${esc(nodeById[l.other].label)}</button>
        <span class="link-ex">Ex. ${esc(l.ex)}</span>
        <div class="link-why">${fmtInline(l.why)}</div>
      </li>`).join('');
    const redoItems = (redo[sel.id] || []).map(([ex, what]) => `
      <li><span class="link-ex">Ex. ${esc(ex)}</span> ${fmtInline(what)}</li>`).join('');

    view.innerHTML = `
      <p class="map-intro">Each arc joins two chapters that the workbook links, and names the exercise where it does. Pick a chapter to see its arcs, what it is for, its main trap, and which exercises to redo on paper. The bar on each row is your Quiz mastery.</p>
      <div class="arc-map">
        <div class="arc-graph" id="arcGraph">
          <svg class="arc-svg" id="arcSvg" aria-hidden="true"></svg>
          ${rowsHtml}
        </div>
        <div class="map-detail">
          <div class="map-detail-head">
            <h3>${esc(sel.label)}</h3>
            <span class="map-mastery">${m.done}/${m.total} mastered</span>
          </div>
          <p><span class="tag-label">WHY IT EXISTS:</span> ${fmtInline(sel.why)}</p>
          <p><span class="tag-label">HOW IT WORKS:</span> ${fmtInline(sel.how)}</p>
          <p><span class="tag-label" style="color:var(--err);">EXAM TRAP:</span> ${fmtInline(sel.trap)}</p>
          <div class="tag-label map-sub">LINKS (${selLinks.length})</div>
          <ul class="link-list">${linkItems}</ul>
          ${redoItems ? `<div class="tag-label map-sub">REDO ON PAPER</div><ul class="redo-list">${redoItems}</ul>` : ''}
          <div class="btn-row">
            <button class="btn primary" id="btnDrillNode">Drill ${esc(sel.id.toUpperCase())} in Quiz →</button>
          </div>
        </div>
      </div>
    `;

    const drawArcs = () => drawMapArcs(sel.id, links);
    drawArcs();
    if (mapResizeHandler) window.removeEventListener('resize', mapResizeHandler);
    mapResizeHandler = () => { if (document.getElementById('arcSvg')) drawArcs(); };
    window.addEventListener('resize', mapResizeHandler);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (document.getElementById('arcSvg')) drawArcs(); });

    view.querySelectorAll('[data-node]').forEach(btn => {
      btn.onclick = () => {
        state.selectedNode = btn.dataset.node;
        saveState();
        render();
      };
    });

    // Hover previews another chapter's arcs without changing the selection.
    view.querySelectorAll('.arc-row').forEach(row => {
      row.onmouseenter = () => drawMapArcs(row.dataset.node, links, sel.id);
      row.onmouseleave = () => drawArcs();
    });

    document.getElementById('btnDrillNode').onclick = () => {
      const ch = window.PYLING2_CHAPTERS.find(c => c.id === sel.id);
      const qs = window.PYLING2_QUESTIONS.filter(q => q.ch === sel.id);
      state.tierFilter = 'all';
      startSession(`${ch.num} · ${ch.title}`, qs, false);
    };
  }

  function drawMapArcs(focusId, links, selectedId) {
    const graph = document.getElementById('arcGraph');
    const svg = document.getElementById('arcSvg');
    if (!graph || !svg) return;
    const gRect = graph.getBoundingClientRect();
    const pos = {};
    graph.querySelectorAll('.arc-row').forEach(r => {
      const dot = r.querySelector('.arc-dot').getBoundingClientRect();
      pos[r.dataset.node] = { x: dot.left + dot.width / 2 - gRect.left, y: dot.top + dot.height / 2 - gRect.top };
    });
    const xs = Object.values(pos).map(p => p.x);
    const x0 = Math.min(...xs);
    const maxBulge = Math.max(16, x0 - 6);
    const ys = Object.values(pos).map(p => p.y);
    const spanMax = Math.max(...ys) - Math.min(...ys) || 1;
    svg.setAttribute('width', gRect.width);
    svg.setAttribute('height', gRect.height);

    const ordered = links.slice().sort((p, q) => {
      const on = l => (l.a === focusId || l.b === focusId) ? 1 : 0;
      return on(p) - on(q);
    });
    svg.innerHTML = ordered.map(l => {
      const p = pos[l.a], q = pos[l.b];
      if (!p || !q) return '';
      const dy = Math.abs(q.y - p.y);
      const bulge = 10 + (maxBulge - 10) * Math.sqrt(dy / spanMax);
      const cx = x0 - bulge * 1.33;
      const on = l.a === focusId || l.b === focusId;
      const cls = on ? (selectedId && focusId !== selectedId ? 'arc preview' : 'arc on') : 'arc';
      return `<path class="${cls}" d="M ${p.x} ${p.y} C ${cx} ${p.y}, ${cx} ${q.y}, ${q.x} ${q.y}"/>`;
    }).join('');
  }

  // ==================== STUDY PLAN ====================
  function renderStudyPlan(view) {
    const phasesHtml = window.PYLING2_PLAN.map(p => `
      <div class="plan-phase">
        <div class="plan-head">
          <span class="plan-title">${esc(p.title)}</span>
          <span class="plan-time">${esc(p.time)}</span>
        </div>
        <div class="plan-items">
          ${p.items.map(item => {
            const done = !!state.planDone[item.id];
            return `
              <label class="plan-item ${done ? 'done' : ''}">
                <input type="checkbox" data-plan="${item.id}" ${done ? 'checked' : ''}/>
                <span>${fmtInline(item.text)}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>
    `).join('');

    view.innerHTML = `
      <div class="filter-bar" style="margin-bottom:14px;">
        <span class="mono" style="font-size:0.8rem;color:var(--warn);">
          [!] HEADS-UP: Pensum timetable lists the exam at <strong>Mon 21 Dec, 12:00</strong> (P.J. Veth 1.01) — not 13:00! Double-check uSis/MyTimetable so you're not an hour late.
        </span>
      </div>
      ${phasesHtml}
    `;

    view.querySelectorAll('[data-plan]').forEach(cb => {
      cb.onchange = () => {
        state.planDone[cb.dataset.plan] = cb.checked;
        saveState();
        render();
      };
    });
  }

  // ==================== PDFS & X vs Y ====================
  function renderRef(view) {
    view.innerHTML = `
      <div class="sec-label"><span>Download / Open Your Light-TUI PDFs</span><span>Hosted right on holo</span></div>
      <div class="pdf-grid">
        <a class="pdf-card" href="pdfs/pyling2-study-guide.pdf" target="_blank">
          <span class="mode-title">pyling2-study-guide.pdf</span>
          <span class="mode-desc">Full 9-page WHY → HOW illustrated study guide with 6 diagrams &amp; self-checks.</span>
        </a>
        <a class="pdf-card" href="pdfs/pyling2-cheatsheet.pdf" target="_blank">
          <span class="mode-title">pyling2-cheatsheet.pdf</span>
          <span class="mode-desc">Condensed 4-page light TUI exam cheatsheet (exact ML4NLP style).</span>
        </a>
      </div>

      <div class="sec-label"><span>Searchable Master "X vs. Y" Contrasts</span><span>15 core pairs</span></div>
      <input class="search-input" id="refSearch" type="text" placeholder="Filter pairs (e.g. pipx, scope, regex, generator, set, sort)..." />
      <table class="ref-table">
        <thead>
          <tr><th style="width:24%;">Pair</th><th style="width:38%;">Concept X</th><th style="width:38%;">Concept Y</th></tr>
        </thead>
        <tbody id="refBody"></tbody>
      </table>
    `;

    const renderRows = (q) => {
      const needle = q.trim().toLowerCase();
      const rows = window.PYLING2_X_VS_Y.filter(r => !needle || r.join(' ').toLowerCase().includes(needle));
      document.getElementById('refBody').innerHTML = rows.map(r => `
        <tr>
          <td><strong>${fmtInline(r[0])}</strong></td>
          <td>${fmtInline(r[1])}</td>
          <td>${fmtInline(r[2])}</td>
        </tr>
      `).join('') || '<tr><td colspan="3" style="text-align:center;color:var(--fg-muted);">No matching pairs.</td></tr>';
    };

    renderRows('');
    document.getElementById('refSearch').oninput = (e) => renderRows(e.target.value);
  }

  // ==================== KEYBOARD & EVENTS ====================
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.onclick = () => applyTheme(btn.dataset.setTheme);
  });

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.onclick = () => {
      currentTab = btn.dataset.tab;
      if (currentTab !== 'quiz') activeSession = null;
      syncTabs();
      render();
    };
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') {
      if (e.key === 'Escape') e.target.blur();
      return;
    }
    if (currentTab !== 'quiz' || !activeSession) return;
    const s = activeSession;
    if (e.key === 'Escape') { activeSession = null; render(); return; }
    if (s.idx >= s.queue.length) return;
    const q = s.queue[s.idx];

    if (q.type === 'mc') {
      if (!s.answered && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) answerMC(idx);
      } else if (s.answered && (e.key === 'Enter' || e.key === 'ArrowRight')) {
        nextQuestion();
      }
    } else {
      if (!s.revealed && e.key === ' ') {
        e.preventDefault();
        revealPaper();
      } else if (!s.revealed && (e.key === 'h' || e.key === 'H')) {
        s.showHint = true;
        render();
      }
    }
  });

  initTheme();
  render();
})();
