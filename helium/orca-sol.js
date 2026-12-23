(function () {
  'use strict';
  function boot() {
    if (document.getElementById('orca-sol-desk')) return;
    var citations = [
      'FORM 404-B: UNAPPROVED VIBE',
      'AUDIT PASSED BY HALLUCINATION',
      'QUORUM: 3/2 AGENTS AGREE',
      'PLEASE INITIAL YOUR EXISTENTIAL DREAD',
      'YOUR CHAOS HAS BEEN ESCALATED TO A WHALE',
      'EXPENSE DENIED: TOO MANY DIMENSIONS',
      'THIS SWARM COULD HAVE BEEN AN EMAIL',
      'CONSENSUS ACHIEVED BY LOUDER FONT',
      'FORM 0: REQUEST TO REQUEST A FORM',
      'THREE CLERKS ENTER. FOUR INVOICES LEAVE.',
      'VIBE INSPECTOR FOUND TRACES OF INTENT',
      'RUBBER STAMP HAS ATTAINED SENTIENCE'
    ];
    function pick() { return citations[Math.floor(Math.random() * citations.length)]; }
    var css = document.createElement('style');
    css.id = 'orca-sol-style';
    css.textContent = `
      #orca-sol-desk{position:fixed;left:12px;bottom:12px;z-index:9000;width:230px;max-width:calc(100vw - 24px);box-sizing:border-box;padding:9px;background:rgba(22,17,5,.92);color:#ffd166;border:1px solid #ffd166;border-radius:8px;font:10px/1.4 monospace;box-shadow:0 0 15px #ffd16622;isolation:isolate}
      #orca-sol-desk button{font:inherit;color:inherit;background:#ffd16612;border:1px solid #ffd16666;border-radius:4px;padding:5px 7px;cursor:pointer;touch-action:manipulation}
      #orca-sol-desk button:hover{background:#ffd16630}
      #orca-sol-desk button:focus-visible{outline:2px solid #fff;outline-offset:2px}
      #orca-sol-title{display:block;width:100%;text-align:left;letter-spacing:.3px}
      #orca-sol-citation{min-height:28px;margin:7px 0;overflow-wrap:anywhere}
      #orca-sol-stamp{float:right}
      #orca-sol-desk.orca-sol-shake{animation:orca-sol-rattle .35s ease-in-out}
      #orca-sol-toast{position:absolute;bottom:calc(100% + 10px);left:0;padding:8px;background:#201704;border:2px solid #ffd166;color:#ffd166;font:bold 12px monospace;white-space:nowrap;pointer-events:none;animation:orca-sol-stamped 1.15s ease-out forwards}
      #orca-sol-ring{position:absolute;inset:-5px;border:2px solid #ffd166;border-radius:12px;pointer-events:none;animation:orca-sol-pulse .7s ease-out forwards}
      @keyframes orca-sol-rattle{20%,60%{transform:translateX(-4px) rotate(-1deg)}40%,80%{transform:translateX(4px) rotate(1deg)}}
      @keyframes orca-sol-pulse{to{transform:scale(1.15);opacity:0}}
      @keyframes orca-sol-stamped{0%{transform:scale(1.3) rotate(-12deg);opacity:0}15%,75%{transform:scale(1) rotate(-5deg);opacity:1}100%{transform:translateY(-15px) rotate(-5deg);opacity:0}}
      @media(prefers-reduced-motion:reduce){#orca-sol-desk.orca-sol-shake,#orca-sol-toast,#orca-sol-ring{animation:none}}
    `;
    (document.head || document.documentElement).appendChild(css);
    var desk = document.createElement('aside');
    desk.id = 'orca-sol-desk';
    desk.setAttribute('aria-label', 'Orca Sol compliance desk');
    desk.innerHTML = '<button id="orca-sol-title" type="button">⚖ ORCA-SOL COMPLIANCE DESK<br>// gpt-6.1-sol</button><div id="orca-sol-citation" role="status">Your swarm is pending paperwork.</div><span>STAFF: 3 / BRAINCELLS: ½</span> <button id="orca-sol-stamp" type="button">STAMP IT</button>';
    document.body.appendChild(desk);
    var message = document.getElementById('orca-sol-citation');
    var shakeTimer;
    function stamp() {
      ['orca-sol-toast', 'orca-sol-ring'].forEach(function (id) {
        var old = document.getElementById(id);
        if (old) old.remove();
        var effect = document.createElement('div');
        effect.id = id;
        effect.setAttribute('aria-hidden', 'true');
        if (id === 'orca-sol-toast') effect.textContent = 'APPROVED AS SLOP';
        desk.appendChild(effect);
        setTimeout(function () { effect.remove(); }, 1200);
      });
    }
    function inject(text) {
      var chaos = window.HeliumChaos;
      if (chaos && typeof chaos.injectEvent === 'function') chaos.injectEvent(text, '#ffd166');
    }
    document.getElementById('orca-sol-title').addEventListener('click', function () {
      var text = pick();
      message.textContent = text;
      inject(text);
      desk.classList.remove('orca-sol-shake');
      void desk.offsetWidth;
      desk.classList.add('orca-sol-shake');
      clearTimeout(shakeTimer);
      shakeTimer = setTimeout(function () { desk.classList.remove('orca-sol-shake'); }, 400);
    });
    document.getElementById('orca-sol-stamp').addEventListener('click', stamp);
    var registered = false;
    function connect() {
      var chaos = window.HeliumChaos;
      if (!chaos) return false;
      if (!registered && typeof chaos.addAgents === 'function') {
        registered = true;
        chaos.addAgents(3, { squad: 'orca-sol', color: '#ffd166', glyph: '⚖', prefix: 'sol-clerk' });
      }
      return registered;
    }
    if (!connect()) {
      var tries = 0;
      var retry = setInterval(function () {
        tries += 1;
        if (connect() || tries >= 10) clearInterval(retry);
      }, 500);
    }
    function bureaucraticCycle() {
      setTimeout(function () {
        if (!document.hidden) inject(pick());
        bureaucraticCycle();
      }, 4000 + Math.random() * 3000);
    }
    bureaucraticCycle();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
}());
