

(function () {
  var K = window.K = window.K || {};
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function mehr(box) {
    var n = parseInt(box.getAttribute('data-mehr'), 10), kids = Array.prototype.slice.call(box.children);
    if (!(n > 0) || kids.length < n + 2) return;
    kids.slice(n).forEach(function (k) { k.classList.add('is-mehr-weg'); });
    box.classList.add('is-gekuerzt');
    var wrap = document.createElement('div'); wrap.className = 'm-mehr';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'k-btn k-btn--quiet';
    b.textContent = (box.getAttribute('data-mehr-text') || 'Show more') + ' (' + (kids.length - n) + ')';
    wrap.appendChild(b); box.parentNode.insertBefore(wrap, box.nextSibling);
    b.addEventListener('click', function () {
      box.classList.remove('is-gekuerzt');
      kids.slice(n).forEach(function (k) { k.classList.remove('is-mehr-weg'); if (K.show) K.show(k); });
      if (K.hide) K.hide(wrap); else wrap.hidden = true;
    });
  }

  function rnd(i, k) { var x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); }
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function css(name, d) { var v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)); return isNaN(v) ? d : v; }
  function scene(sec) {
    var outer = sec.querySelector('.m-t9__outer'), stage = sec.querySelector('.m-t9__stage'), board = sec.querySelector('.m-t9__board');
    if (!outer || !stage || !board) return;
    var cards = Array.prototype.slice.call(board.children), n = cards.length;
    var minN = 6;
    if (reduced || n < minN) { sec.classList.add('is-still'); return; }
    sec.classList.add('is-live');
    board.setAttribute('data-szene', 'flug');
    var head = sec.querySelector('.m-t9__text');
    var waves = Math.max(2, Math.ceil(n / 3)), wave = css('--scene-wave', 0.06), travel = css('--scene-travel', 0.24);
    var tau = css('--scene-smooth', 275), start = 0.29;
    var cur = cards.map(function () { return 0; }), target = 0, last = 0, ends = [];
    function layout() {
      var W = stage.clientWidth, H = stage.clientHeight, cw = cards[0].offsetWidth, ch = 116, gap = 12;

      var th = head ? head.offsetHeight : 0, top = -175 + th / 2 + 32, room = H / 2 - top - 32;
      var cols = Math.max(2, Math.min(Math.round(Math.sqrt(n * 2.2)), Math.floor((W - 32) / (cw * 0.6 + gap)))), rows = Math.ceil(n / cols);
      var s = Math.min(css('--scene-end-scale', 0.9), (W - 32) / (cols * (cw + gap)), room / (rows * (ch + gap)));
      ends = cards.map(function (c, i) {
        var r = Math.floor(i / cols), k = i % cols, inRow = Math.min(cols, n - r * cols);
        return { x: (k - (inRow - 1) / 2) * (cw + gap) * s, y: top + (r + 0.5) * (ch + gap) * s, s: s };
      });
      cards.forEach(function (c, i) {
        c._st = { x: (rnd(i, 1) - 0.5) * W * 0.96, y: (rnd(i, 2) - 0.5) * H * 0.9, r: -12 + rnd(i, 3) * 26, s: 0.8 + rnd(i, 4) * 0.3, o: 0.3 + rnd(i, 5) * 0.7 };
      });
    }
    function progress() {
      var r = outer.getBoundingClientRect(), vh = window.innerHeight;
      return Math.min(1, Math.max(0, (vh - r.top) / (r.height + vh)));
    }
    function frame(t) {
      var dt = Math.min(64, t - (last || t)); last = t;
      var a = 1 - Math.exp(-dt / tau);
      target = progress();
      cards.forEach(function (c, i) {
        var w = i % waves, p0 = start + w * wave, lp = Math.min(1, Math.max(0, (target - p0) / travel));
        cur[i] += (ease(lp) - cur[i]) * a;
        var q = cur[i], st = c._st, e = ends[i];
        var x = st.x + (e.x - st.x) * q, y = st.y + (e.y - st.y) * q, rot = st.r * (1 - q), sc = st.s + (e.s - st.s) * q, op = st.o + (1 - st.o) * q;
        c.style.transform = 'translate(-50%, -50%) translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';
        c.style.opacity = op.toFixed(3);
      });
      if (head) { var hp = Math.min(1, Math.max(0, (target - 0.29) / 0.42)); head.style.transform = 'translate(-50%, calc(-50% - ' + (hp * 175).toFixed(1) + 'px))'; }
      sec.classList.toggle('is-done', target > start + (waves - 1) * wave + travel);
      if (running) requestAnimationFrame(loop);
    }
    layout(); window.addEventListener('resize', layout);

    var running = false;
    function loop(t) { if (!running) return; frame(t); }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !running) { running = true; last = 0; requestAnimationFrame(loop); } else if (!e.isIntersecting) running = false; }); });
    io.observe(outer);
  }
  function init() {
    document.querySelectorAll('[data-mehr]').forEach(mehr);
    document.querySelectorAll('.m-t9').forEach(scene);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
