(function () {
  'use strict';
  var P = 'orca-sonnet-';
  var COLOR = '#c084fc';
  var LINES = [
    'A boid forgets its prompt\nyet still pushes straight to main\nterribly confident',
    'Bold use of negative space.\nThe swarm has no plan. Neither does the gallery.',
    'Seventeen agents, one thought:\n"surely someone else is reading the logs."',
    'The canvas weeps lavender.\nA merge conflict blooms like a lotus.',
    'Critique: derivative of itself.\nFive stars. Would deadlock again.',
    'Each particle a tiny CEO\nconfidently reorganizing nothing.',
    'I have seen the swarm at dusk.\nIt rm -rf\'d the sunset. Magnificent.',
    'Devastating. The agents await\nan approval that will never come.'
  ];
  var BURSTS = ['\u2726', '\u2756', '\u2766', '"OH NO"', '"BOLD CHOICE"', '\u2726', '\u2756', '\u2766'];
  var idx = 0;

  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function oneLine(s) { return s.replace(/\n/g, ' / '); }

  function build() {
    if (document.getElementById(P + 'card')) return;
    var st = document.createElement('style');
    st.id = P + 'style';
    st.textContent =
      '#' + P + 'card{position:fixed;right:12px;bottom:12px;width:250px;z-index:99990;padding:8px 10px;' +
      'background:rgba(30,10,50,.82);color:#e9d5ff;border:1px solid ' + COLOR + ';border-radius:8px;' +
      'font:11px/1.4 ui-monospace,Menlo,monospace;box-shadow:0 0 14px ' + COLOR + ',inset 0 0 8px rgba(192,132,252,.3);' +
      'pointer-events:auto;text-shadow:0 0 6px ' + COLOR + '}' +
      '#' + P + 'title{font-size:9px;letter-spacing:.08em;color:' + COLOR + ';margin-bottom:5px;font-weight:bold}' +
      '#' + P + 'text{min-height:48px;white-space:pre-line;font-style:italic;transition:opacity .4s}' +
      '#' + P + 'btn{margin-top:6px;background:transparent;color:' + COLOR + ';border:1px solid ' + COLOR + ';' +
      'border-radius:4px;font:inherit;font-size:10px;padding:2px 8px;cursor:pointer}' +
      '#' + P + 'btn:hover{background:' + COLOR + ';color:#1e0a32}' +
      '.' + P + 'burst{position:fixed;z-index:99991;pointer-events:none;color:' + COLOR + ';font:bold 22px serif;' +
      'text-shadow:0 0 10px ' + COLOR + ';animation:' + P + 'rise 2.6s ease-out forwards}' +
      '@keyframes ' + P + 'rise{0%{opacity:1;transform:translateY(0) rotate(0)}100%{opacity:0;transform:translateY(-55vh) rotate(' + '25deg)}}';
    document.head.appendChild(st);

    var card = document.createElement('div');
    card.id = P + 'card';
    card.innerHTML = '<div id="' + P + 'title">ORCA-SONNET DRAMATIC CRITIC // claude-sonnet-5-5</div>' +
      '<div id="' + P + 'text"></div><button id="' + P + 'btn" type="button">CRITIQUE STORM</button>';
    document.body.appendChild(card);

    var text = document.getElementById(P + 'text');
    function show() {
      text.style.opacity = 0;
      setTimeout(function () {
        text.textContent = LINES[idx++ % LINES.length];
        text.style.opacity = 1;
      }, 400);
    }
    text.textContent = LINES[idx++];
    setInterval(show, 5000);

    document.getElementById(P + 'btn').addEventListener('click', function () {
      var n = 6 + Math.floor(Math.random() * 5);
      for (var i = 0; i < n; i++) (function (i) {
        setTimeout(function () {
          var b = document.createElement('div');
          b.className = P + 'burst';
          b.textContent = rnd(BURSTS);
          b.style.left = (5 + Math.random() * 85) + 'vw';
          b.style.top = (55 + Math.random() * 35) + 'vh';
          document.body.appendChild(b);
          setTimeout(function () { b.remove(); }, 2700);
        }, i * 90);
      })(i);
      var H = window.HeliumChaos;
      if (H) {
        try {
          if (H.addAgents) H.addAgents(3, { squad: 'orca-sonnet', color: COLOR, glyph: '\u2766', prefix: 'sonnet-bard' });
          if (H.injectEvent) for (var k = 0; k < 3; k++) H.injectEvent(oneLine(rnd(LINES)), COLOR);
        } catch (e) {}
      }
    });
  }

  function hookChaos() {
    var spawned = false, tries = 0;
    function attach() {
      var H = window.HeliumChaos;
      if (!H) return false;
      try {
        if (!spawned) {
          spawned = true;
          if (H.addAgents) H.addAgents(3, { squad: 'orca-sonnet', color: COLOR, glyph: '\u2766', prefix: 'sonnet-bard' });
        }
        (function loop() {
          try { if (H.injectEvent) H.injectEvent(oneLine(rnd(LINES)), COLOR); } catch (e) {}
          setTimeout(loop, 5000 + Math.random() * 3000);
        })();
      } catch (e) {}
      return true;
    }
    if (attach()) return;
    var t = setInterval(function () {
      tries++;
      if (attach() || tries >= 10) clearInterval(t);
    }, 1000);
  }

  function start() { build(); hookChaos(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
