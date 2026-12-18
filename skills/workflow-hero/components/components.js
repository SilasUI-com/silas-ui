

(function () {
  "use strict";
  var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  function reduced() { return !!(mq && mq.matches); }
  document.documentElement.classList.add("k-motion");

  document.addEventListener("visibilitychange", function () { document.documentElement.classList.toggle("k-verborgen", document.hidden); });

  var io = null;
  function reveal(scope) {
    scope.querySelectorAll("[data-k-reveal-group]").forEach(function (g) {
      g.querySelectorAll("[data-k-reveal], [data-reveal]").forEach(function (el, i) {
        if (!el.style.getPropertyValue("--i")) el.style.setProperty("--i", i);
      });
    });
    var els = scope.querySelectorAll("[data-k-reveal]:not(.is-in), [data-reveal]:not(.is-in)");
    if (reduced() || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        });
      }, { rootMargin: "0px 0px -20px 0px", threshold: 0 });
    }
    els.forEach(function (el) { io.observe(el); });
  }

  function roll(el) {
    if (el.getAttribute("data-k-roll-ready")) return;
    var text = el.textContent.replace(/\s+/g, " ").trim();
    if (!text) return;
    var host = el.closest("a, button") || el;
    if (host !== el) {
      if (!host.hasAttribute("aria-label")) host.setAttribute("aria-label", host.textContent.replace(/\s+/g, " ").trim());
    } else {
      var sr = document.createElement("span");
      sr.className = "k-sr-only";
      sr.textContent = text;
      el.parentNode.insertBefore(sr, el);
    }
    el.textContent = "";
    el.setAttribute("aria-hidden", "true");
    Array.prototype.forEach.call(text, function (ch, i) {
      var s = document.createElement("span");
      s.className = "k-roll__char";
      s.style.setProperty("--ci", i);
      s.textContent = ch === " " ? " " : ch;
      el.appendChild(s);
    });
    el.setAttribute("data-k-roll-ready", "1");
  }

  function marquee(root) {
    if (root.getAttribute("data-k-marquee-ready")) return;
    var track = root.querySelector(".k-marquee__track");
    if (!track) return;
    var step = root.getAttribute("data-k-marquee") === "step";
    root.setAttribute("data-k-marquee-ready", "1");

    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { root.classList.toggle("is-off", !en[0].isIntersecting); }).observe(root);
    if (step) { root.classList.add("k-marquee--step"); ticker(root, track); return; }

    var orig = Array.prototype.slice.call(track.children), clone = null, built = 0;
    function mute(el) {
      el.setAttribute("aria-hidden", "true");
      if (el.matches("a, button")) el.tabIndex = -1;
      el.querySelectorAll("a, button").forEach(function (a) { a.tabIndex = -1; });
    }
    function size() {
      var speed = parseFloat(getComputedStyle(root).getPropertyValue("--marquee-speed")) || 55;
      var dur = track.getBoundingClientRect().width / speed;
      if (dur > 0) root.style.setProperty("--k-marquee-dur", dur.toFixed(2) + "s");
    }
    function setW() {
      var a = track.firstElementChild, b = track.lastElementChild;
      return b.offsetLeft + b.offsetWidth - a.offsetLeft + (parseFloat(getComputedStyle(track).paddingRight) || 0);
    }

    var logos = !!track.querySelector(".k-demo-logo, .k-logo");
    function build() {
      var strip = root.clientWidth;
      if (!strip || !orig.length) return;
      built = strip;
      track.querySelectorAll("[data-k-wdh]").forEach(function (k) { k.remove(); });
      if (clone) { clone.remove(); clone = null; }
      if (logos) {
        var still = setW() < strip;
        root.classList.toggle("is-static", still);
        if (still) return;
        clone = track.cloneNode(true); mute(clone); root.appendChild(clone); size();
        return;
      }
      for (var guard = 0; !reduced() && setW() < strip && guard < 40; guard++) {
        orig.forEach(function (c) { var k = c.cloneNode(true); k.setAttribute("data-k-wdh", ""); mute(k); track.appendChild(k); });
      }
      clone = track.cloneNode(true);
      mute(clone);
      root.appendChild(clone);
      size();
    }
    build();
    if ("ResizeObserver" in window) {
      new ResizeObserver(function () { if (root.clientWidth > built || (logos && root.clientWidth !== built)) build(); else size(); }).observe(root);
    } else window.addEventListener("resize", function () { if (root.clientWidth > built) build(); });
  }

  function ticker(root, track) {
    var timer = null, paused = false;
    var ms = parseFloat(getComputedStyle(root).getPropertyValue("--ticker-interval")) * 1000 || 1000;
    function shift() {
      if (paused || reduced() || document.hidden || root.classList.contains("is-off")) return;
      var first = track.firstElementChild;
      if (!first) return;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      var w = first.getBoundingClientRect().width + gap;
      track.style.transform = "translateX(" + (-w) + "px)";
      track.addEventListener("transitionend", function done(e) {
        if (e.target !== track) return;
        track.removeEventListener("transitionend", done);
        track.style.transition = "none";
        track.appendChild(first);
        track.style.transform = "none";
        void track.offsetWidth;
        track.style.transition = "";
      });
    }
    root.addEventListener("mouseenter", function () { paused = true; });
    root.addEventListener("mouseleave", function () { paused = false; });
    root.addEventListener("focusin", function () { paused = true; });
    root.addEventListener("focusout", function () { paused = false; });
    timer = setInterval(shift, ms);
    return timer;
  }

  function tok(name, fb) { var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); return v || fb; }
  function ms(name, fb) { var v = tok(name, ""); var n = parseFloat(v); return isNaN(n) ? fb : (/ms$/.test(v) ? n : n * 1000); }
  function still() { return reduced() || document.documentElement.classList.contains("k-reduce") || !Element.prototype.animate; }
  var OUT = [{ opacity: 1, transform: "none", filter: "none" }, { opacity: 0, transform: "translateY(-4px)", filter: "blur(2px)" }];
  var IN = [{ opacity: 0, transform: "translateY(4px)", filter: "blur(2px)" }, { opacity: 1, transform: "none", filter: "none" }];
  function swap(el, text) {
    if (!el || el.textContent === text) return;
    if (still()) { el.textContent = text; return; }
    if (el._kSwap) el._kSwap.cancel();
    var a = el.animate(OUT, { duration: ms("--dur-fast", 150), easing: tok("--ease-exit", "ease-in"), fill: "forwards" });
    el._kSwap = a;
    a.onfinish = function () {
      if (el._kSwap !== a) return;
      el.textContent = text; a.cancel(); el._kSwap = null;
      el.animate(IN, { duration: ms("--dur-base", 200), easing: tok("--ease-enter", "ease-out") });
    };
  }
  function show(el) {
    if (!el) return;
    if (el._kHide) { el._kHide.cancel(); el._kHide = null; }
    if (!el.hidden) return;
    el.hidden = false;
    if (!still()) el.animate(IN, { duration: ms("--dur-slow", 300), easing: tok("--ease-enter", "ease-out") });
  }
  function hide(el) {
    if (!el || el.hidden || el._kHide) return;
    if (still()) { el.hidden = true; return; }
    var a = el.animate(OUT, { duration: ms("--dur-fast", 150), easing: tok("--ease-exit", "ease-in"), fill: "forwards" });
    el._kHide = a;
    a.onfinish = function () { if (el._kHide !== a) return; el._kHide = null; el.hidden = true; a.cancel(); };
  }
  function filter(items, keep) {
    var goes = [], stays = [], comes = [];
    items.forEach(function (it, i) {
      var k = !!keep(it, i);
      if (k) (it.hidden ? comes : stays).push(it); else if (!it.hidden) goes.push(it);
    });
    if (still()) { items.forEach(function (it, i) { it.hidden = !keep(it, i); }); return; }
    var out = ms("--dur-fast", 150), slide = ms("--dur-slow", 300), ease = tok("--ease-enter", "ease-out");
    goes.forEach(function (it) { it.animate(OUT, { duration: out, easing: tok("--ease-exit", "ease-in"), fill: "forwards" }); });
    setTimeout(function () {
      var before = stays.map(function (it) { return it.getBoundingClientRect(); });
      goes.forEach(function (it) { it.hidden = true; it.getAnimations().forEach(function (x) { x.cancel(); }); });
      comes.forEach(function (it) { it.hidden = false; });
      stays.forEach(function (it, i) {
        var b = it.getBoundingClientRect(), dx = before[i].left - b.left, dy = before[i].top - b.top;
        if (dx || dy) it.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: slide, easing: ease });
      });
      comes.forEach(function (it) { it.animate([{ opacity: 0, transform: "scale(.98)", filter: "blur(2px)" }, { opacity: 1, transform: "none", filter: "none" }], { duration: slide, easing: ease }); });
    }, goes.length ? out : 0);
  }

  function init(scope) {
    scope = scope || document;
    reveal(scope);
    scope.querySelectorAll(".k-roll").forEach(roll);
    scope.querySelectorAll("[data-k-marquee]").forEach(marquee);
  }
  if (mq && mq.addEventListener) mq.addEventListener("change", function () { if (reduced()) reveal(document); });
  window.kMotion = { init: init, roll: roll, swap: swap, show: show, hide: hide, filter: filter };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { init(); });
  else init();
})();

(function () {
  "use strict";

  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  function reduced() { return !!(mqReduce && mqReduce.matches) || document.documentElement.classList.contains("k-reduce"); }
  function emit(el, index, value, auto) {
    el.dispatchEvent(new CustomEvent("k:change", { bubbles: true, detail: { index: index, value: value, auto: !!auto } }));
  }

  var AUTO_DEFAULT = 6570;
  function initAutoplay(el, advance) {
    var attr = el.hasAttribute("data-autoplay") ? "data-autoplay" : el.hasAttribute("data-k-autoplay") ? "data-k-autoplay" : null;
    if (!attr || reduced()) return;
    if (/^(aus|off|false|0)$/i.test(el.getAttribute(attr) || "")) return;
    var ms = parseInt(el.getAttribute(attr), 10) || AUTO_DEFAULT;
    el.style.setProperty("--k-autoplay", ms + "ms");
    el.classList.add("is-auto");
    var scope = el.closest("[data-k-autoplay-scope]") || el.closest("section") || el.parentElement;
    var hover = false, focus = false;
    function sync() { el.classList.toggle("is-paused", hover || focus); }
    scope.addEventListener("mouseenter", function () { hover = true; sync(); });
    scope.addEventListener("mouseleave", function () { hover = false; sync(); });
    scope.addEventListener("focusin", function (e) { focus = !!(e.target.matches && e.target.matches(":focus-visible")); sync(); });
    scope.addEventListener("focusout", function (e) { if (!scope.contains(e.relatedTarget)) { focus = false; sync(); } });
    if ("IntersectionObserver" in window) {
      el.classList.add("is-off");
      new IntersectionObserver(function (en) { el.classList.toggle("is-off", !en[0].isIntersecting); }, { threshold: 0.25 }).observe(scope);
    }
    el.addEventListener("animationend", function (e) {
      if (!(e.elapsedTime > 0)) return;
      if (e.animationName !== "k-autoplay" || reduced()) return;
      advance();
    });
    if (mqReduce && mqReduce.addEventListener) mqReduce.addEventListener("change", function () { el.classList.toggle("is-auto", !reduced()); });
  }

  function showPanel(p) {
    if (!p) return;
    if (p._kLeave) { p._kLeave.cancel(); p._kLeave = null; p.classList.remove("is-leaving"); p.style.top = p.style.left = p.style.width = ""; p.removeAttribute("aria-hidden"); p.inert = false; }
    p.hidden = false;
  }

  function panelLage(p) {
    if (!p || p.hidden || p._kLeave || reduced() || !p.animate || !p.offsetParent) return null;
    return { top: p.offsetTop, left: p.offsetLeft, w: p.offsetWidth };
  }
  function hidePanel(p, lage) {
    if (!p || p.hidden || p._kLeave) return;
    if (lage === undefined) lage = panelLage(p);
    if (!lage) { p.hidden = true; return; }
    var top = lage.top, left = lage.left, w = lage.w;
    p.classList.add("is-leaving");
    p.setAttribute("aria-hidden", "true"); p.inert = true;
    p.style.top = top + "px"; p.style.left = left + "px"; p.style.width = w + "px";
    var a = p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" });
    p._kLeave = a;
    a.onfinish = function () {
      if (p._kLeave !== a) return;
      p._kLeave = null; p.hidden = true; a.cancel();
      p.classList.remove("is-leaving"); p.style.top = p.style.left = p.style.width = "";
      p.removeAttribute("aria-hidden"); p.inert = false;
    };
  }
  function arrowTo(key, i, n, horizontal) {
    var next = horizontal ? "ArrowRight" : "ArrowDown", prev = horizontal ? "ArrowLeft" : "ArrowUp";
    if (key === next) return (i + 1) % n;
    if (key === prev) return (i - 1 + n) % n;
    if (key === "Home") return 0;
    if (key === "End") return n - 1;
    return null;
  }

  function initAccordion(root) {
    var items = Array.prototype.filter.call(root.children, function (c) { return c.classList.contains("k-accordion__item"); });
    var triggers = items.map(function (it) { return it.querySelector(".k-accordion__trigger"); });
    var multi = root.hasAttribute("data-k-multi");
    function set(i, open) {
      var it = items[i], tr = triggers[i];
      if (!it || !tr) return;
      it.classList.toggle("is-open", open);
      tr.setAttribute("aria-expanded", open ? "true" : "false");
    }
    triggers.forEach(function (tr, i) {
      if (!tr) return;
      set(i, tr.getAttribute("aria-expanded") === "true");
      tr.addEventListener("click", function () {
        var open = !items[i].classList.contains("is-open");
        if (open && !multi) items.forEach(function (_, j) { if (j !== i) set(j, false); });
        set(i, open);
        emit(root, open ? i : -1, open ? tr.getAttribute("data-value") : null);
      });
      tr.addEventListener("keydown", function (e) {
        var to = arrowTo(e.key, i, triggers.length, false);
        if (to !== null) { e.preventDefault(); triggers[to].focus(); }
      });
    });
    initAutoplay(root, function () {
      var cur = items.map(function (it) { return it.classList.contains("is-open"); }).indexOf(true);
      var nx = (cur + 1) % items.length;
      items.forEach(function (_, j) { if (j !== nx) set(j, false); });
      set(nx, true);
      emit(root, nx, triggers[nx] && triggers[nx].getAttribute("data-value"), true);
    });
  }

  var platzQ = [], platzR = 0;
  function platzBuendeln(m) {
    if (platzQ.indexOf(m) < 0) platzQ.push(m);
    if (platzR) return;
    var raf = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
    platzR = raf(function () { platzR = 0; var q = platzQ; platzQ = []; q.map(function (f) { return f(); }).forEach(function (w) { if (w) w(); }); });
  }

  function uebersprungen(el) { return !!(el.checkVisibility && el.checkVisibility() && !el.checkVisibility({ contentVisibilityAuto: true })); }
  document.addEventListener("contentvisibilityautostatechange", function (e) {
    if (e.skipped || !e.target.querySelectorAll) return;
    e.target.querySelectorAll('.k-tabs[role="tablist"]').forEach(function (l) { if (l._kPlace) l._kPlace(); });
  }, true);
  function initTabs(list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    var vertical = list.getAttribute("aria-orientation") === "vertical";
    var ind = list.querySelector(".k-tabs__indicator");
    function messen() {
      if (!ind || uebersprungen(list)) return null;
      var cur = tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0];
      if (!cur) return null;
      var x = cur.offsetLeft - list.clientLeft, w = cur.offsetWidth;
      return function () { list.style.setProperty("--k-x", x + "px"); list.style.setProperty("--k-w", w + "px"); };
    }
    function place() { platzBuendeln(messen); }
    list._kPlace = place;

    var scroller = list.parentElement && list.parentElement.classList.contains("k-tabs-scroll") ? list.parentElement : null;
    function reveal(t) {
      if (!scroller || scroller.scrollWidth <= scroller.clientWidth + 1) return;
      var sr = scroller.getBoundingClientRect(), tr = t.getBoundingClientRect(), pad = 16, d = 0;
      if (tr.left < sr.left + pad) d = tr.left - sr.left - pad;
      else if (tr.right > sr.right - pad) d = tr.right - sr.right + pad;
      if (d) scroller.scrollBy({ left: d, behavior: reduced() ? "auto" : "smooth" });
    }
    function select(i, focus, auto) {
      var panelOf = function (t) { return document.getElementById(t.getAttribute("aria-controls")); };
      var gehen = [];
      tabs.forEach(function (t, j) { if (j !== i) { var p = panelOf(t); if (p && !p.hidden && !p._kLeave) gehen.push([p, panelLage(p)]); } });
      tabs.forEach(function (t, j) {
        var on = j === i;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      gehen.forEach(function (g) { hidePanel(g[0], g[1]); });
      showPanel(panelOf(tabs[i]));
      var jetzt = function () { var w = messen(); if (w) w(); reveal(tabs[i]); };
      if (window.requestAnimationFrame) requestAnimationFrame(jetzt); else jetzt();
      if (focus) tabs[i].focus({ preventScroll: true });
      emit(list, i, tabs[i].getAttribute("data-value"), auto);
    }
    tabs.forEach(function (t, i) {
      t.tabIndex = t.getAttribute("aria-selected") === "true" ? 0 : -1;
      t.addEventListener("click", function () { select(i, false); });
      t.addEventListener("keydown", function (e) {
        var to = arrowTo(e.key, i, tabs.length, !vertical);
        if (to !== null) { e.preventDefault(); select(to, true); }
      });
    });
    place();
    initAutoplay(list, function () {
      var cur = tabs.map(function (t) { return t.getAttribute("aria-selected") === "true"; }).indexOf(true);
      select((cur + 1) % tabs.length, false, true);
    });
    requestAnimationFrame(function () { list.classList.add("is-ready"); });
    if ("ResizeObserver" in window) new ResizeObserver(place).observe(list);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  }

  function initToggle(btn) {
    var target = document.getElementById(btn.getAttribute("aria-controls"));
    if (!target) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      target.classList.toggle("is-open", open);
    });
  }

  function initEng(nav) {
    if (nav._kEng || !window.ResizeObserver) return; nav._kEng = true;
    function eng() {
      var war = nav.classList.contains("is-eng");
      nav.classList.remove("is-eng");
      var m = nav.querySelector(".k-nav__menu"), a = nav.querySelector(".k-nav__actions"), b = nav.querySelector(".k-nav__brand");
      var zu = false;
      if (m && m.offsetParent !== null) {
        var rm = m.getBoundingClientRect(), luft = 16;
        if (a && a.offsetParent !== null && rm.right + luft > a.getBoundingClientRect().left) zu = true;
        if (b && b.getBoundingClientRect().right + luft > rm.left) zu = true;
        if (m.scrollWidth > m.clientWidth + 1) zu = true;
        var bar = m.parentElement; if (bar && bar.scrollWidth > bar.clientWidth + 1) zu = true;
      }
      nav.classList.toggle("is-eng", zu);
      if (war && !zu) { var o = nav.querySelector('[data-k-menu][aria-expanded="true"]'); if (o && window.matchMedia("(min-width: 1024px)").matches) o.click(); }
    }
    new ResizeObserver(eng).observe(nav);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(eng);
  }

  function initMenu(btn) {
    var menu = document.getElementById(btn.getAttribute("aria-controls"));
    if (!menu) return;
    var nav = btn.closest(".k-nav");
    var labelOpen = btn.getAttribute("aria-label") || "Open menu";
    var labelClose = btn.getAttribute("data-label-close") || "Close menu";
    menu.querySelectorAll(".k-menu__list > li, .k-menu__actions").forEach(function (el, i) { el.style.setProperty("--i", i); });
    function focusables() {
      return Array.prototype.filter.call(
        menu.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'),
        function (el) { return el.offsetParent !== null; });
    }
    function set(open) {
      if (open && nav) menu.style.setProperty("--k-menu-top", Math.max(0, nav.getBoundingClientRect().bottom) + "px");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? labelClose : labelOpen);
      menu.classList.toggle("is-open", open);
      if (nav) nav.classList.toggle("is-open", open);
      document.documentElement.classList.toggle("k-scroll-lock", open);
      if (open) { var f = focusables()[0]; if (f) setTimeout(function () { f.focus(); }, 30); }
    }
    btn.addEventListener("click", function () { set(btn.getAttribute("aria-expanded") !== "true"); });
    var overlay = menu.querySelector(".k-menu__overlay");
    if (overlay) overlay.addEventListener("click", function () { set(false); btn.focus(); });
    document.addEventListener("keydown", function (e) {
      if (btn.getAttribute("aria-expanded") !== "true") return;
      if (e.key === "Escape") { set(false); btn.focus(); return; }
      if (e.key === "Tab") {
        var f = [btn].concat(focusables()), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.matchMedia("(min-width: 1024px)").addEventListener("change", function (m) { if (m.matches && nav && !nav.classList.contains("is-eng")) set(false); });
  }

  var megas = [];
  function closeAllMega(except) { megas.forEach(function (m) { if (m !== except) m.set(false); }); }
  function initMega(btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    var nav = btn.closest(".k-nav"), timer = null;
    var m = {
      set: function (open) {
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        panel.classList.toggle("is-open", open);
        if (nav) nav.classList.toggle("is-open", open || megas.some(function (x) { return x !== m && x.isOpen(); }));
      },
      isOpen: function () { return btn.getAttribute("aria-expanded") === "true"; }
    };
    megas.push(m);
    function openNow() { clearTimeout(timer); closeAllMega(m); m.set(true); }
    function closeSoon() { clearTimeout(timer); timer = setTimeout(function () { m.set(false); }, 120); }
    var hover = window.matchMedia("(hover: hover)").matches;
    if (hover) {
      btn.addEventListener("mouseenter", openNow);
      btn.addEventListener("mouseleave", closeSoon);
      panel.addEventListener("mouseenter", function () { clearTimeout(timer); });
      panel.addEventListener("mouseleave", closeSoon);
    }
    btn.addEventListener("click", function () { if (m.isOpen() && !hover) m.set(false); else openNow(); });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); openNow(); var f = panel.querySelector("a, button"); if (f) f.focus(); }
    });
    panel.addEventListener("focusout", function (e) {
      if (!panel.contains(e.relatedTarget) && e.relatedTarget !== btn) m.set(false);
    });
    panel.addEventListener("keydown", function (e) { if (e.key === "Escape") { m.set(false); btn.focus(); } });
    btn.addEventListener("keydown", function (e) { if (e.key === "Escape") m.set(false); });
  }
  document.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest(".k-mega, [data-k-mega]")) closeAllMega(null);
  });

  function initNav(nav) {
    function check() { nav.classList.toggle("is-scrolled", window.scrollY > 0); }
    window.addEventListener("scroll", check, { passive: true });
    check();
  }

  function init(scope) {
    scope = scope || document;
    scope.querySelectorAll("[data-k-accordion]").forEach(initAccordion);
    scope.querySelectorAll('.k-tabs[role="tablist"]').forEach(initTabs);
    scope.querySelectorAll("[data-k-toggle]").forEach(initToggle);
    scope.querySelectorAll("[data-k-menu]").forEach(initMenu);
    scope.querySelectorAll(".k-nav").forEach(initEng);
    scope.querySelectorAll("[data-k-mega]").forEach(initMega);
    scope.querySelectorAll(".k-nav[data-k-nav]").forEach(initNav);
  }
  window.kDisclosure = { init: init };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { init(); });
  else init();
})();

(function () {
  "use strict";

  function initRange(r) {
    var out = r.id ? document.querySelector('[data-k-range-out="' + r.id + '"]') : null;
    var fmt = r.getAttribute("data-k-format");
    function upd() {
      var min = parseFloat(r.min || 0), max = parseFloat(r.max || 100), v = parseFloat(r.value);
      r.style.setProperty("--k-fill", ((v - min) / (max - min) * 100) + "%");
      if (out) out.textContent = fmt ? fmt.replace("{v}", r.value) : r.value;
    }
    r.addEventListener("input", upd);
    upd();
  }

  function initStepper(s) {
    var input = s.querySelector(".k-stepper__input");
    var dec = s.querySelector('[data-k-step="-1"]'), inc = s.querySelector('[data-k-step="1"]');
    if (!input) return;
    function num(a, d) { var n = parseFloat(input.getAttribute(a)); return isNaN(n) ? d : n; }
    function upd() {
      var v = parseFloat(input.value) || 0;
      if (dec) dec.disabled = v <= num("min", -Infinity);
      if (inc) inc.disabled = v >= num("max", Infinity);
    }
    function step(d) {
      var v = (parseFloat(input.value) || 0) + d * num("step", 1);
      v = Math.min(num("max", Infinity), Math.max(num("min", -Infinity), v));
      input.value = v;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      upd();
    }
    if (dec) dec.addEventListener("click", function () { step(-1); });
    if (inc) inc.addEventListener("click", function () { step(1); });
    input.addEventListener("input", upd);
    upd();
  }

  function init(scope) {
    scope = scope || document;
    scope.querySelectorAll("input.k-range").forEach(initRange);
    scope.querySelectorAll("[data-k-stepper]").forEach(initStepper);
  }
  window.kForm = { init: init };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { init(); });
  else init();
})();

(function () {
  'use strict';
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduce = !!(mq && mq.matches);
  root.classList.add('k-gfx');
  if (reduce) root.classList.add('k-reduce');

  var TARGETS = '.k-mrow, .k-node, .k-flow__wire, .k-mbars > span, [data-reveal]';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  function msVar(el, name, fallback) {
    var v = getComputedStyle(el).getPropertyValue(name).trim();
    if (!v) return fallback;
    var n = parseFloat(v);
    if (isNaN(n)) return fallback;
    return /ms$/.test(v) ? n : n * 1000;
  }

  var RO = 'ResizeObserver' in window;
  function innerW(el) {
    var w = el.clientWidth;
    if (!w) return 0;
    var cs = getComputedStyle(el);
    return w - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
  }

  var BREITEN = [
    ['.k-flow:not([data-m-router])', 460, 0],
    ['.k-stage--duo', 600, 0],
    ['.k-window', 480, 800],
    ['.k-carousel', 600, 900]
  ];

  function setupBreite(scope) {
    var ro = RO ? new ResizeObserver(function (en) {
      en.map(function (e) { return [e.target, innerW(e.target)]; }).forEach(function (x) { x[0]._kSetzen(x[1]); });
    }) : null;
    BREITEN.forEach(function (b) {
      Array.prototype.forEach.call(scope.querySelectorAll(b[0]), function (el) {
        if (el._kBreite) return;
        el._kSetzen = function (w) {
          if (!w) return;
          el.classList.toggle('is-kompakt', w < b[1]);
          if (b[2]) el.classList.toggle('is-schmal', w < b[2]);
        };
        el._kBreite = function () { el._kSetzen(innerW(el)); };
        if (ro) ro.observe(el); else { el._kBreite(); window.addEventListener('resize', el._kBreite); }
      });
    });
  }

  function replay(panel) {
    if (reduce || !panel || !panel.querySelectorAll) return;
    var boxes = panel.matches('[data-k-play]') ? [panel] : Array.prototype.slice.call(panel.querySelectorAll('[data-k-play]'));

    if (!boxes.length) return;
    if (panel._kReplay) cancelAnimationFrame(panel._kReplay);
    boxes.forEach(function (b) { b.classList.remove('is-in'); });
    panel._kReplay = requestAnimationFrame(function () {
      panel._kReplay = requestAnimationFrame(function () {
        panel._kReplay = 0;
        boxes.forEach(function (b) { b.classList.add('is-in'); });
      });
    });
  }
  function panelOf(e) {
    var el = e.target, i = e.detail ? e.detail.index : -1;
    if (!el || !el.querySelectorAll || i < 0) return null;
    var tab = el.querySelectorAll('[role="tab"]')[i];
    if (tab) {
      var id = tab.getAttribute('aria-controls'), sc = el.closest('section') || document;
      return id ? (sc.querySelector('[id="' + id + '"]') || document.getElementById(id)) : null;
    }
    var item = Array.prototype.filter.call(el.children, function (c) { return c.classList.contains('k-accordion__item'); })[i];
    return item ? (item.querySelector('.k-accordion__panel') || item) : null;
  }
  document.addEventListener('k:change', function (e) { replay(panelOf(e)); });

  function hosts(scope) {
    Array.prototype.forEach.call((scope || document).querySelectorAll('.k-wash, .k-blobs'), function (a) {
      var p = a.parentElement;
      if (p && !p.classList.contains('k-art-host')) p.classList.add('k-art-host');
    });
  }
  hosts(document);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { hosts(document); });
  window.kGrafik = { replay: replay, hosts: hosts };

  function setupPlay(scope) {
    var boxes = scope.querySelectorAll('[data-k-play]');
    Array.prototype.forEach.call(boxes, function (box) {

      var items = Array.prototype.slice.call(box.querySelectorAll(TARGETS));
      items = items.filter(function (el) { return !el.classList.contains('k-flow__wire'); })
        .concat(items.filter(function (el) { return el.classList.contains('k-flow__wire'); }));
      items.forEach(function (el, i) {
        if (!el.style.getPropertyValue('--i')) el.style.setProperty('--i', String(i));
      });
    });
    if (reduce || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(boxes, function (box) { box.classList.add('is-in'); box.classList.add('is-live'); });
      return;
    }
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
    function setLive(box) { box.classList.toggle('is-live', !!box._kVis && !box._kHover); }
    var liveIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target._kVis = e.isIntersecting; setLive(e.target); });
    }, { threshold: 0 });
    Array.prototype.forEach.call(boxes, function (box) {
      revealIO.observe(box); liveIO.observe(box);
      var ziel = box.classList.contains('k-ticker') && box.parentElement ? box.parentElement : box;
      ziel.addEventListener('mouseenter', function () { box._kHover = true; setLive(box); });
      ziel.addEventListener('mouseleave', function () { box._kHover = false; setLive(box); });
    });
  }

  function isLive(el) {
    var box = el.closest('[data-k-play]');
    return !box || box.classList.contains('is-live');
  }

  var TURNS = [-16, 27, -20, 25, -18, 29, -24, 21, -28, 17, -31, 23];
  function setupTicker(t) {
    var track = t.querySelector('.k-ticker__track');
    if (!track || track.dataset.kTicker) return;
    track.dataset.kTicker = '1';
    var n = track.children.length;
    if (!n) return;
    Array.prototype.slice.call(track.children).forEach(function (s) { track.appendChild(s.cloneNode(true)); });
    var slots = Array.prototype.slice.call(track.children);
    var cs = getComputedStyle(t);
    var visible = parseInt(cs.getPropertyValue('--ticker-visible'), 10) || 4;
    var edge = parseFloat(cs.getPropertyValue('--ticker-edge-scale')) || 0.5455;
    var turn = parseFloat(cs.getPropertyValue('--ticker-edge-turn')) || 0.826;
    var every = msVar(t, '--ticker-step', 900);
    var roll = msVar(t, '--dur-roll', 500);
    var k = 0;
    function render() {
      var first = slots[0];
      if (!first.offsetWidth && !t.classList.contains('is-reset')) return;
      var stepPx = first.offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0);
      track.style.transform = 'translateX(' + (-k * stepPx) + 'px)';
      slots.forEach(function (s, j) {
        var pos = j - k;
        var base = TURNS[(j % n) % TURNS.length];
        var inner = s.firstElementChild;
        var sc = 0, rot = base;
        if (pos === 0 || pos === visible - 1) { sc = edge; rot = base * turn; }
        else if (pos > 0 && pos < visible - 1) { sc = 1; rot = 0; }
        s.style.transformOrigin = pos <= (visible / 2) - 1 ? '100% 50%' : '0% 50%';
        s.style.transform = 'scale(' + sc + ')';
        if (inner) inner.style.transform = 'rotate(' + rot + 'deg)';
      });
    }
    function reset() {
      t.classList.add('is-reset');
      k = 0; render();
      void track.offsetWidth;
      t.classList.remove('is-reset');
    }
    function snap() { t.classList.add('is-reset'); render(); void track.offsetWidth; t.classList.remove('is-reset'); }
    if (RO) new ResizeObserver(function () { if (t.offsetWidth) snap(); }).observe(t);
    else snap();
    if (reduce) return;
    window.setInterval(function () {
      if (reduce || !isLive(t) || document.hidden) return;
      k += 1; render();
      if (k >= n) window.setTimeout(reset, roll + 20);
    }, every);
  }

  function setupCarousel(c) {
    var track = c.querySelector('.k-carousel__track');
    var viewport = c.querySelector('.k-carousel__viewport');
    if (viewport && !viewport.hasAttribute('data-k-crop')) viewport.setAttribute('data-k-crop', 'karussell');
    var prev = c.querySelector('[data-k-prev]');
    var next = c.querySelector('[data-k-next]');
    if (!track || !viewport) return;
    var index = 0;
    function metrics() {
      var first = track.firstElementChild;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      var step = first ? first.getBoundingClientRect().width + gap : 0;
      var cs = getComputedStyle(viewport);
      var inner = viewport.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var max = Math.max(0, track.scrollWidth - inner);
      return { step: step, max: max, count: step ? Math.ceil(max / step - 0.02) : 0 };
    }
    function set(x) { track.style.transform = 'translateX(' + (-x) + 'px)'; }
    function render() {
      if (!viewport.clientWidth) return;
      var m = metrics();
      if (index > m.count) index = m.count;
      if (index < 0) index = 0;
      set(index * m.step);
      if (prev) prev.disabled = index <= 0;
      if (next) next.disabled = index >= m.count;
    }
    if (prev) prev.addEventListener('click', function () { index -= 1; render(); });
    if (next) next.addEventListener('click', function () { index += 1; render(); });

    var gesetzt = [];
    function gleicheZeilen() {
      gesetzt.forEach(function (e) { e.style.minHeight = ''; }); gesetzt = [];
      if (!viewport.clientWidth) return;
      var art = function (e) { return String(e.className).split(' ')[0]; };
      var karten = Array.prototype.filter.call(track.children, function (k) { return k.getClientRects().length; });
      if (karten.length < 2 || karten.some(function (k) { return art(k) !== art(karten[0]) || k.children.length !== karten[0].children.length; })) return;
      var oben = karten[0].getBoundingClientRect().top;
      if (karten.some(function (k) { return Math.abs(k.getBoundingClientRect().top - oben) > 2; })) return;
      var stellen = [];
      function sammle(teile) {
        if (teile.some(function (t) { return !t || art(t) !== art(teile[0]); })) return false;
        if (/absolute|fixed/.test(getComputedStyle(teile[0]).position)) return true;
        if (/k-card__body|k-timeline__body/.test(art(teile[0])) && teile.every(function (t) { return t.children.length === teile[0].children.length; }))
          for (var j = 0; j < teile[0].children.length; j++) if (!sammle(teile.map(function (t) { return t.children[j]; }))) break;
        stellen.push(teile); return true;
      }
      for (var i = 0; i < karten[0].children.length; i++) if (!sammle(karten.map(function (k) { return k.children[i]; }))) return;
      stellen.forEach(function (teile) {
        var h = Math.max.apply(null, teile.map(function (t) { return t.getBoundingClientRect().height; }));
        teile.forEach(function (t) { if (h - t.getBoundingClientRect().height > 0.5) { t.style.minHeight = h + 'px'; gesetzt.push(t); } });
      });
    }
    function neu() { gleicheZeilen(); render(); }
    if (RO) new ResizeObserver(neu).observe(viewport); else window.addEventListener('resize', neu);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(neu);

    var drag = null, moved = false;
    function transformMode() { return !/auto|scroll/.test(getComputedStyle(viewport).overflowX); }
    viewport.addEventListener('pointerdown', function (e) {
      if (!transformMode() || e.button !== 0) return;
      if (e.target.closest('button, input, select, textarea')) return;
      var m = metrics();
      drag = { x0: e.clientX, y0: e.clientY, t0: e.timeStamp, base: index * m.step, m: m, id: e.pointerId, on: false };
      moved = false;
    });
    viewport.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
      if (!drag.on) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) { if (Math.abs(dy) > 10) drag = null; return; }
        drag.on = true; moved = true;
        try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
        track.style.transition = 'none';
        c.classList.add('is-dragging');
      }
      var x = drag.base - dx, end = drag.m.count * drag.m.step;
      if (x < 0) x = x * 0.35; else if (x > end) x = end + (x - end) * 0.35;
      set(x);
      e.preventDefault();
    });
    function release(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null;
      if (!d.on) return;
      var dx = e.clientX - d.x0, v = dx / Math.max(1, e.timeStamp - d.t0);
      var n = Math.round((d.base - dx) / (d.m.step || 1));
      if (Math.abs(dx) > d.m.step * 0.2 || Math.abs(v) > 0.5) n = Math.round(d.base / (d.m.step || 1)) + (dx < 0 ? 1 : -1) * Math.max(1, Math.round(Math.abs(dx) / (d.m.step || 1)));
      index = n;
      track.style.transition = '';
      c.classList.remove('is-dragging');
      render();
    }
    viewport.addEventListener('pointerup', release);
    viewport.addEventListener('pointercancel', release);
    viewport.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    viewport.addEventListener('dragstart', function (e) { if (transformMode()) e.preventDefault(); });
    render();
  }

  function setupTableToggles(scope) {
    scope.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.k-table__toggle') : null;
      if (!btn) return;
      var row = document.getElementById(btn.getAttribute('aria-controls'));
      if (!row) return;
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (window.kMotion) (open ? window.kMotion.hide : window.kMotion.show)(row); else row.hidden = open;
    });
  }

  function setupDuo(stage) {
    var second = stage.querySelector(':scope > .k-window + .k-window');
    if (!second) return;
    function m() { if (second.offsetHeight) stage.style.setProperty('--k-duo-h', second.offsetHeight + 'px'); }
    m();
    if (RO) new ResizeObserver(m).observe(second);
  }

  function fotoLeer(slot) {
    Array.prototype.forEach.call(slot.querySelectorAll(':scope > :is(picture, img, video)'), function (m) { m.remove(); });
    slot.removeAttribute('data-foto');
    slot.setAttribute('data-foto-leer', '');
    slot.classList.remove('k-foto--text');
    Array.prototype.forEach.call(slot.querySelectorAll('.k-btn--glass'), function (b) { b.classList.remove('k-btn--glass'); b.classList.add('k-btn--secondary'); });

    if (!slot.children.length) { slot.insertAdjacentHTML('beforeend', STANDARD_ERSATZ); if (playBereit) setupPlay(slot); }
  }
  var playBereit = false;
  var IC = function (d) { return '<svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + d + '</svg>'; };
  var LEITUNGEN = '<svg class="k-flow__wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="k-flow__wire is-active" d="M20 24 C35 24 35 50 50 50"/><path class="k-flow__wire is-active" d="M50 50 C65 50 65 76 80 76"/></svg>';
  var STANDARD_ERSATZ = '<div class="k-foto__ersatz k-foto__ersatz--standard" data-foto-ersatz data-grafik data-k-play aria-hidden="true"><div class="k-foto__kette" data-tone="2">' + LEITUNGEN +
    '<span class="k-foto__glied" style="--x:20;--y:24"><span class="k-gtile" data-tone="1">' + IC('<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>') + '</span></span>' +
    '<span class="k-foto__glied is-running" data-tone="2" style="--x:50;--y:50"><span class="k-gtile" data-tone="2">' + IC('<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>') + '</span></span>' +
    '<span class="k-foto__glied" style="--x:80;--y:76"><span class="k-gtile" data-tone="6">' + IC('<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="m9 15 2 2 4-4"/>') + '</span></span>' +
    '</div></div>';
  function fotoDa(slot) {
    Array.prototype.forEach.call(slot.querySelectorAll(':scope > [data-foto-ersatz]'), function (e) { e.remove(); });
  }
  function setupFoto(slot) {
    var m = slot.querySelector('img, video');
    var src = m && (m.getAttribute('src') || m.getAttribute('poster') || (m.tagName === 'VIDEO' && m.querySelector('source[src]')) || (m.closest('picture') && m.closest('picture').querySelector('source[srcset]')));
    if (!m || !src) { fotoLeer(slot); return; }
    if (m.tagName === 'IMG') {
      if (m.complete) { if (m.naturalWidth > 0) fotoDa(slot); else fotoLeer(slot); return; }
      m.addEventListener('load', function () { fotoDa(slot); }, { once: true });
      m.addEventListener('error', function () { fotoLeer(slot); }, { once: true });
      return;
    }
    m.addEventListener('error', function () { fotoLeer(slot); }, { once: true });
    fotoDa(slot);
  }

  ready(function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-foto]'), setupFoto);
    setupBreite(document);
    setupPlay(document); playBereit = true;
    Array.prototype.forEach.call(document.querySelectorAll('.k-stage--duo'), setupDuo);
    Array.prototype.forEach.call(document.querySelectorAll('.k-ticker'), setupTicker);
    Array.prototype.forEach.call(document.querySelectorAll('[data-k-carousel]'), setupCarousel);
    setupTableToggles(document);
  });

  if (mq && mq.addEventListener) {
    mq.addEventListener('change', function (e) {
      reduce = e.matches;
      root.classList.toggle('k-reduce', reduce);
      if (reduce) Array.prototype.forEach.call(document.querySelectorAll('[data-k-play]'), function (b) { b.classList.add('is-in'); });
    });
  }
})();

(function () {
  'use strict';
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return !!(mq && mq.matches) || root.classList.contains('k-reduce'); }
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function live(el) { var b = el.closest('[data-k-play]'); return (!b || b.classList.contains('is-live')) && !document.hidden; }
  var NS = 'http://www.w3.org/2000/svg';

  var tokCache = {};
  function tokMs(name, fallback) {
    if (tokCache[name] != null) return tokCache[name];
    var probe = document.createElement('i');
    probe.style.cssText = 'position:absolute;visibility:hidden;transition-duration:var(' + name + ')';
    document.body.appendChild(probe);
    var v = getComputedStyle(probe).transitionDuration; probe.remove();
    var n = parseFloat(v); n = isNaN(n) ? 0 : (/ms$/.test(v) ? n : n * 1000);
    return (tokCache[name] = n > 0 ? n : fallback);
  }
  function tokNum(name, fallback) { var n = parseFloat(getComputedStyle(root).getPropertyValue(name)); return isNaN(n) ? fallback : n; }

  function colorOf(name) {
    if (/^g-\d$/.test(name)) return 'var(--' + name + ')';
    return 'var(--' + (name || 'success') + ')';
  }
  function pt(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx - r * Math.cos(a), cy - r * Math.sin(a)]; }
  function f(n) { return Math.round(n * 100) / 100; }
  function setupGauge(svg) {
    var vals = svg.getAttribute('data-k-gauge').trim().split(/[\s,]+/).map(Number).filter(function (n) { return n > 0; });
    var cols = (svg.getAttribute('data-k-gauge-colors') || 'success warning danger').split(/\s+/);

    var cx = 100, cy = 96, R = 83, r = 77, gap = 4, W0 = 25, W1 = 135;
    svg.setAttribute('viewBox', '0 6 200 78');
    svg.setAttribute('preserveAspectRatio', 'xMidYMin meet');
    var total = vals.reduce(function (a, b) { return a + b; }, 0);
    var free = (W1 - W0) - gap * (vals.length - 1), at = W0;
    vals.forEach(function (v, i) {
      var a0 = at, a1 = at + free * v / total;
      at = a1 + gap;
      if (i === 0) a0 = 0;
      if (i === vals.length - 1) a1 = 180;
      var large = a1 - a0 > 180 ? 1 : 0;
      var o0 = pt(cx, cy, R, a0), o1 = pt(cx, cy, R, a1), i1 = pt(cx, cy, r, a1), i0 = pt(cx, cy, r, a0);
      var d = 'M' + f(o0[0]) + ' ' + f(o0[1]) + 'A' + R + ' ' + R + ' 0 ' + large + ' 1 ' + f(o1[0]) + ' ' + f(o1[1]) +
        'L' + f(i1[0]) + ' ' + f(i1[1]) + 'A' + r + ' ' + r + ' 0 ' + large + ' 0 ' + f(i0[0]) + ' ' + f(i0[1]) + 'Z';
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      p.setAttribute('class', 'k-vgauge__seg');
      p.style.fill = p.style.stroke = colorOf(cols[i]);
      p.style.setProperty('--i', String(i));
      svg.appendChild(p);
    });
  }

  function roll() { return tokMs('--dur-roll', 500); }

  function clipCycle(list) {
    var p = list.parentElement;
    if (!p || p.classList.contains('k-cycle-clip') || getComputedStyle(p).overflowY !== 'visible') return;
    var w = document.createElement('div');
    w.className = 'k-cycle-clip';
    p.insertBefore(w, list); w.appendChild(list);
  }
  function setupCycle(list) {
    var every = parseInt(list.getAttribute('data-k-cycle'), 10) || tokMs('--loop-step', 2400);
    if (list.getAttribute('data-k-cycle-dir') !== 'up') clipCycle(list);
    var up = list.getAttribute('data-k-cycle-dir') === 'up';
    var busy = false;
    function stepOf(item) { return item.offsetHeight + (parseFloat(getComputedStyle(list).rowGap) || 0); }
    function enter(item) { if (!item) return; item.classList.remove('is-enter'); void item.offsetWidth; item.classList.add('is-enter'); }
    function stepDown() {
      var last = list.lastElementChild;
      list.style.setProperty('--k-cycle-step', stepOf(last) + 'px');
      list.classList.add('is-shift');
      list.insertBefore(last, list.firstElementChild);
      enter(last);
      void list.offsetWidth;
      list.classList.add('is-go');
      window.setTimeout(function () { list.classList.remove('is-shift', 'is-go'); busy = false; }, roll() + 100);
    }
    function stepUp() {
      var first = list.firstElementChild, step = stepOf(first);
      var box = list.parentElement, h = box.clientHeight, next = null;
      Array.prototype.some.call(list.children, function (c) { if (c.offsetTop + c.offsetHeight > h + 1) { next = c; return true; } return false; });
      list.style.setProperty('--k-cycle-step', step + 'px');
      first.classList.add('is-leave');
      enter(next);
      list.classList.add('is-up');
      window.setTimeout(function () {
        list.appendChild(first);
        first.classList.remove('is-leave');
        list.classList.remove('is-up');
        busy = false;
      }, roll() + 50);
    }
    function step() {
      if (busy || reduced() || !live(list) || list.children.length < 2) return;
      busy = true;
      (up ? stepUp : stepDown)();
    }
    window.setInterval(step, every);
  }

  function setupRoles(box) {
    var items = Array.prototype.slice.call(box.querySelectorAll('.k-vrole'));
    if (items.length < 2) return;
    var every = parseInt(box.getAttribute('data-k-roles'), 10) || 3200;
    window.setInterval(function () {
      if (reduced() || !live(box)) return;
      var cur = items.findIndex(function (x) { return x.classList.contains('is-open'); });
      var prev = items[cur];
      if (prev) { prev.classList.add('is-closing'); prev.classList.remove('is-open'); window.setTimeout(function () { prev.classList.remove('is-closing'); }, 320); }
      items[(cur + 1) % items.length].classList.add('is-open');
    }, every);
  }

  function setupType(el) {
    var text = el.getAttribute('data-k-type') || el.textContent;
    var caret = el.querySelector('.k-vcaret');
    var node = document.createTextNode(text);
    el.textContent = ''; el.appendChild(node); if (caret) el.appendChild(caret);
    if (reduced()) return;
    var n = text.length, dir = -1, wait = 0;
    window.setInterval(function () {
      if (reduced() || !live(el)) return;
      if (wait > 0) { wait--; return; }
      n += dir;
      if (n <= 0) { n = 0; dir = 1; wait = 4; }
      if (n >= text.length) { n = text.length; dir = -1; wait = 18; }
      node.nodeValue = text.slice(0, n);
    }, 90);
  }

  function setupTimeline(list) {
    var marks = Array.prototype.slice.call(list.querySelectorAll('.k-timeline__dot[data-tone]'));
    if (!marks.length) return;
    function build() {
      var r = list.getBoundingClientRect();
      if (!r.width) return;
      var stops = marks.map(function (m) {
        var b = m.getBoundingClientRect();
        return 'var(--g-' + m.getAttribute('data-tone') + ') ' + (b.left + b.width / 2 - r.left).toFixed(1) + 'px';
      });
      list.style.setProperty('--k-tl-line', 'linear-gradient(90deg, ' + stops.join(', ') + ')');
      list.style.setProperty('--k-tl-w', list.scrollWidth + 'px');
    }
    build();
    if ('ResizeObserver' in window) new ResizeObserver(build).observe(list);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  }

  function loop(el, every, fn) {
    window.setInterval(function () { if (!reduced() && live(el)) fn(); }, every);
  }

  function setupWalk(list) {
    var alle = Array.prototype.filter.call(list.children, function (c) { return !c.hidden; });

    var art = function (c) { return String(c.className).split(' ')[0]; }, n = {};
    alle.forEach(function (c) { n[art(c)] = (n[art(c)] || 0) + 1; });
    var haupt = Object.keys(n).sort(function (a, b) { return n[b] - n[a]; })[0];
    var items = alle.filter(function (c) { return art(c) === haupt; });
    if (items.length < 2) return;
    var at = items.findIndex(function (x) { return x.classList.contains('is-on'); });
    if (at < 0) { at = 0; items[0].classList.add('is-on'); }
    loop(list, parseInt(list.getAttribute('data-k-walk'), 10) || tokMs('--loop-step', 2400), function () {
      items[at].classList.remove('is-on'); at = (at + 1) % items.length; items[at].classList.add('is-on');
    });
  }

  function setupTick(el) {
    if (!el.closest('[data-grafik]')) return;

    var txt = el.textContent, m = txt.match(/\d(?:[\d.,'\u202f\u00a0]*\d)?(?!.*\d)/);
    if (!m) return;
    var lang = document.documentElement.lang || '', tok = m[0], seps = tok.replace(/\d/g, ''), kinds = seps.split('').filter(function (c, i, a) { return a.indexOf(c) === i; });
    var langDec = lang ? (new Intl.NumberFormat(lang).formatToParts(1.5).find(function (x) { return x.type === 'decimal'; }) || { value: '.' }).value : '';
    var decSep = '', grpSep = '';
    if (kinds.length >= 2) { decSep = seps.charAt(seps.length - 1); grpSep = kinds.filter(function (c) { return c !== decSep; })[0]; }
    else if (kinds.length === 1) {
      var k = kinds[0], after = tok.length - tok.lastIndexOf(k) - 1;
      if (seps.length > 1) grpSep = k; else if (after !== 3 || (lang && k === langDec)) decSep = k; else grpSep = k;
    }
    var di = decSep ? tok.lastIndexOf(decSep) : -1, dec = di >= 0 ? tok.length - di - 1 : 0;
    var start = parseFloat((di >= 0 ? tok.slice(0, di) : tok).replace(/\D/g, '') + (dec ? '.' + tok.slice(di + 1) : ''));
    var NF = lang ? new Intl.NumberFormat(lang, { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: !!grpSep }) : null;
    var step = parseFloat(el.getAttribute('data-k-tick')) || Math.max(Math.pow(10, -dec), Math.round(start * 0.004 * Math.pow(10, dec)) / Math.pow(10, dec));
    var top = start + Math.max(step * 3, start * tokNum('--loop-tick-range', 0.03)), v = start, dir = 1;
    var pre = txt.slice(0, m.index), post = txt.slice(m.index + m[0].length);
    function fmt(n) {
      if (NF) return NF.format(n);
      var p = n.toFixed(dec).split('.'), i = p[0];
      if (grpSep && i.length > 3) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, grpSep);
      return i + (dec ? (decSep || '.') + p[1] : '');
    }
    el.style.fontVariantNumeric = 'tabular-nums';
    loop(el, parseInt(el.getAttribute('data-k-tick-every'), 10) || tokMs('--loop-step', 2400), function () {
      v += dir * step * (1 + Math.floor(Math.random() * 2));
      if (v >= top) { v = top; dir = -1; } else if (v <= start) { v = start; dir = 1; }
      el.textContent = pre + fmt(v) + post;
      el.classList.remove('is-tick'); void el.offsetWidth; el.classList.add('is-tick');
    });
  }

  var breathers = [];
  function setupBreathe(box) {
    if (!Element.prototype.animate) return;
    var amp = tokNum('--loop-breathe-amp', 0.06), dur = tokMs('--loop-breathe', 4250), targets, pseudo = null, axis = 'y';
    if (box.querySelector('.k-vbar')) { targets = box.querySelectorAll('.k-vbar'); pseudo = '::before'; axis = 'x'; }
    else if (box.querySelector('.k-vcols')) targets = box.querySelectorAll('.k-vcols > span > i');
    else if (box.matches('.k-mbars') || box.querySelector('.k-mbars')) targets = box.matches('.k-mbars') ? box.children : box.querySelectorAll('.k-mbars > span');
    else targets = box.children;
    if (box.getAttribute('data-k-breathe') === 'x') axis = 'x';
    Array.prototype.forEach.call(targets, function (t, i) {
      var lo = 1 - amp * (0.5 + ((i * 37) % 10) / 20), hi = 1 + amp * 0.25;
      var k = axis === 'x' ? [{ scale: '1 1' }, { scale: lo + ' 1' }, { scale: hi + ' 1' }, { scale: '1 1' }] : [{ scale: '1 1' }, { scale: '1 ' + lo }, { scale: '1 ' + hi }, { scale: '1 1' }];
      var o = { duration: dur * (1 + (i % 3) * 0.15), iterations: Infinity, easing: 'ease-in-out', delay: tokMs('--dur-roll', 500) * 2 + i * 180 };
      if (pseudo) o.pseudoElement = pseudo;
      if (!pseudo) t.style.transformOrigin = axis === 'x' ? 'left center' : 'center bottom';
      var a = t.animate(k, o); breathers.push({ a: a, el: box });
    });
  }

  function pathOf(g) {
    if (g.tagName === 'path') return g.getAttribute('d');
    if (g.tagName === 'line') return 'M' + g.getAttribute('x1') + ' ' + g.getAttribute('y1') + 'L' + g.getAttribute('x2') + ' ' + g.getAttribute('y2');
    if (g.tagName === 'polyline') return 'M' + g.getAttribute('points').trim().replace(/\s+/g, ' L');
    return null;
  }
  function setupTravel(el) {
    var shapes = el.matches('path, line, polyline') ? [el] : Array.prototype.slice.call(el.querySelectorAll('path, line, polyline')).filter(function (s) { return s.matches('.is-active, [data-k-travel]') || el.querySelectorAll('path, line, polyline').length === 1; });
    shapes.forEach(function (s, i) {
      var d = pathOf(s); if (!d) return;
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'k-vtravel'); c.setAttribute('r', '3'); c.setAttribute('cx', '0'); c.setAttribute('cy', '0');
      c.style.offsetPath = "path('" + d + "')";
      c.style.animationDelay = (i * -0.4) + 's';
      s.parentNode.insertBefore(c, s.nextSibling);
    });
  }

  function setupRedraw(el) {
    var paths = el.matches('path, polyline') ? [el] : el.querySelectorAll('path, polyline');
    Array.prototype.forEach.call(paths, function (p) { if (p.getAttribute('fill') && p.getAttribute('fill') !== 'none' && !p.matches('[data-k-redraw]')) return; p.classList.add('k-vredraw'); });
  }

  function setupSwitch(box) {
    var sw = box.querySelectorAll('input[type=checkbox], [role=switch]');
    if (!sw.length) return;
    var tgt = box.getAttribute('data-k-switch-target'), n = 0;
    loop(box, parseInt(box.getAttribute('data-k-switch'), 10) || tokMs('--loop-step', 2400) * 1.5, function () {
      var s = sw[n++ % sw.length], on;
      if (s.tagName === 'INPUT') { s.checked = !s.checked; on = s.checked; } else { on = s.getAttribute('aria-checked') !== 'true'; s.setAttribute('aria-checked', String(on)); }
      s.dispatchEvent(new Event('change', { bubbles: true }));
      if (tgt) Array.prototype.forEach.call(document.querySelectorAll(tgt), function (t) { t.classList.toggle('is-on', on); });
    });
  }

  var UEBERLAPP = '[data-ueberlapp], .k-avatar-group';

  var FEST = ':scope > .is-active, :scope > .is-selected, :scope > [aria-current], :scope > [aria-selected="true"]';
  var EXPLIZIT = '[data-k-cycle],[data-k-type],[data-k-walk],[data-k-tick],[data-k-breathe],[data-k-travel],[data-k-redraw],[data-k-switch]';
  function setupAuto(g) {
    if (g.querySelector(EXPLIZIT)) return;
    if (g.getAnimations && g.getAnimations({ subtree: true }).some(function (a) { var t = a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming(); return t && t.iterations === Infinity; })) return;
    var art = '';
    if (g.querySelector('.k-vbar, .k-vcols, .k-mbars')) { if (!reduced()) setupBreathe(g); art = 'breathe'; }
    else if (g.querySelector('svg polyline, svg path.k-vline__line, .k-vig-spark__line')) {
      Array.prototype.forEach.call(g.querySelectorAll('svg polyline, svg path.k-vline__line, .k-vig-spark__line'), function (p) { p.classList.add('k-vredraw'); });
      art = 'redraw';
    } else {
      var list = Array.prototype.find.call(g.querySelectorAll('.k-mrows, .k-vrows, ul, ol, tbody, [class*="__rows"], [class*="__list"]'), function (l) { return l.children.length >= 3 && !l.closest(UEBERLAPP) && !l.querySelector(FEST); })
        || Array.prototype.find.call(g.querySelectorAll('*'), function (l) {
          var k = l.children; if (k.length < 3 || l.closest('svg') || l.closest(UEBERLAPP) || l.querySelector(FEST)) return false;
          var c = k[0].className; if (typeof c !== 'string' || !c) return false;
          return Array.prototype.filter.call(k, function (x) { return x.className === c || String(x.className).split(' ')[0] === c.split(' ')[0]; }).length >= 3;
        });
      if (list) { list.setAttribute('data-k-walk', ''); setupWalk(list); art = 'walk'; }
      else {
        var num = Array.prototype.find.call(g.querySelectorAll('span, b, strong, p, div'), function (e) { return !e.children.length && /\d/.test(e.textContent) && /^[\s\d.,%€+−\-]+$/.test(e.textContent.trim()); });
        if (num) { num.setAttribute('data-k-tick', ''); setupTick(num); art = 'tick'; }
        else {
          var dot = g.querySelector('.k-vdot');
          if (dot) { dot.classList.add('k-vdot--live'); art = 'pulse'; }
          else { var ring = g.querySelector('svg circle, svg path'); if (ring) { ring.classList.add('k-vdot--wait'); art = 'wait'; } }
        }
      }
    }
    if (art) g.setAttribute('data-k-loop-art', art);
  }

  function syncBreathers() {
    breathers.forEach(function (b) {
      if (reduced()) { b.a.cancel(); return; }
      var on = live(b.el); if (on && b.a.playState === 'paused') b.a.play(); else if (!on && b.a.playState === 'running') b.a.pause();
    });
  }

  ready(function () {
    each('.k-timeline--marks', setupTimeline);
    each('svg[data-k-gauge]', setupGauge);
    each('[data-k-cycle]', setupCycle);
    each('[data-k-roles]', setupRoles);
    each('[data-k-type]', setupType);
    each('[data-k-walk]', setupWalk);
    each('[data-k-tick]', setupTick);
    if (!reduced()) each('[data-k-breathe]', setupBreathe);
    each('[data-k-travel]', setupTravel);
    each('[data-k-redraw]', setupRedraw);
    each('[data-k-switch]', setupSwitch);
    window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { each('[data-k-loop]', setupAuto); }); });
    window.setInterval(function () { if (breathers.length) syncBreathers(); }, 400);
  });
})();

(function () {
  'use strict';
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return !!(mq && mq.matches) || root.classList.contains('k-reduce'); }
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  function live(el) {
    if (reduced() || document.hidden) return false;
    var box = el.closest('[data-k-play]');
    return !box || box.classList.contains('is-live');
  }
  function tokMs(name, fallback) {
    var v = getComputedStyle(root).getPropertyValue(name).trim();
    var n = parseFloat(v);
    if (!v || isNaN(n) || n <= 0) return fallback;
    return /ms$/.test(v) ? n : n * 1000;
  }
  function parseTime(t) {
    var m = /^(\d+):(\d{2})$/.exec((t || '').trim());
    return m ? parseInt(m[1], 10) * 60 + parseInt(m[2], 10) : NaN;
  }
  function fmt(sec) { var m = Math.floor(sec / 60), s = sec % 60; return m + ':' + (s < 10 ? '0' : '') + s; }

  function setupCountdown(el) {
    if (el._kCount) return;
    el._kCount = true;
    var start = parseTime(el.textContent);
    var total = parseInt(el.getAttribute('data-k-countdown'), 10);
    if (isNaN(start)) return;
    if (isNaN(total) || total < start) total = start;
    var timer = el.closest('.k-timer');
    var rest = start;
    function paint() {
      el.textContent = fmt(rest);
      if (timer && total > 0) timer.style.setProperty('--k-timer-p', String(Math.round(rest / total * 1000) / 1000));
    }
    paint();
    setInterval(function () {
      if (!live(el)) return;
      rest = rest > 1 ? rest - 1 : start;
      paint();
    }, 1000);
  }

  function setSpeaker(box, who) {
    if (!who) return;
    var scene = box.closest('[data-grafik], [data-k-play]') || box.parentElement;
    if (!scene) return;
    var tiles = scene.querySelectorAll('.k-call__tile[data-who]');
    Array.prototype.forEach.call(tiles, function (t) { t.classList.toggle('is-speaking', t.getAttribute('data-who') === who); });
  }
  function setupCaptions(box) {
    if (box._kCap) return;
    box._kCap = true;
    var lines = box.querySelectorAll('.k-caption__line');
    if (lines.length < 3) return;
    var newest = lines[1];
    setSpeaker(box, newest.getAttribute('data-who'));
    setInterval(function () {
      if (!live(box)) return;
      var first = box.querySelector('.k-caption__line');
      if (!first) return;
      box.appendChild(first);
      var fresh = box.querySelectorAll('.k-caption__line')[1];
      Array.prototype.forEach.call(box.querySelectorAll('.k-caption__line.is-new'), function (l) { l.classList.remove('is-new'); });
      if (fresh) {
        void fresh.offsetWidth;
        fresh.classList.add('is-new');
        setSpeaker(box, fresh.getAttribute('data-who'));
      }
    }, Math.round(tokMs('--loop-step', 2400) * 1.25));
  }

  function init(scope) {
    scope = scope || document;
    Array.prototype.forEach.call(scope.querySelectorAll('[data-k-countdown]'), setupCountdown);
    Array.prototype.forEach.call(scope.querySelectorAll('[data-k-captions]'), setupCaptions);
  }
  ready(function () { init(document); });
})();

(function () {
  "use strict";
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  var stack = [];

  function isModal(el) { return !el.classList.contains("k-popover"); }
  function focusables(el) {
    return Array.prototype.filter.call(el.querySelectorAll(FOCUSABLE), function (n) { return n.offsetParent !== null || n === document.activeElement; });
  }
  function tokMs(name, fb) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    var n = parseFloat(v);
    return isNaN(n) ? fb : (/ms$/.test(v) ? n : (/s$/.test(v) ? n * 1000 : n));
  }

  function drawerHost(el) {
    if (el.classList.contains("k-drawer") && el.classList.contains("k-embed") && el.parentElement)
      el.parentElement.classList.toggle("is-drawer-open", el.classList.contains("is-open"));
  }

  function drawerHosts() {
    Array.prototype.forEach.call(document.querySelectorAll(".k-drawer.k-embed.is-open"), drawerHost);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", drawerHosts); else drawerHosts();

  function open(el, trigger) {
    if (!el || el.classList.contains("is-open")) return;
    el._kTrigger = trigger || document.activeElement;
    if (isModal(el)) {
      var scrim = document.createElement("div");
      scrim.className = "k-scrim" + (el.classList.contains("k-dialog") ? " k-scrim--dialog" : "") + (el.classList.contains("k-embed") ? " k-embed" : "");
      scrim.setAttribute("aria-hidden", "true");
      el.parentNode.insertBefore(scrim, el);
      void scrim.offsetWidth;
      scrim.classList.add("is-open");
      scrim.addEventListener("click", function () { close(el); });
      el._kScrim = scrim;
      if (!el.hasAttribute("data-k-nolock") && !el.classList.contains("k-embed")) document.documentElement.style.overflow = "hidden";
    } else if (el._kTrigger) {
      el._kTrigger.setAttribute("aria-expanded", "true");
    }
    el.classList.add("is-open");
    drawerHost(el);
    el.removeAttribute("inert");
    stack.push(el);
    var first = el.querySelector("[autofocus]") || focusables(el)[0];
    if (!first) { el.setAttribute("tabindex", "-1"); first = el; }
    setTimeout(function () { first.focus({ preventScroll: true }); }, 30);
    el.dispatchEvent(new CustomEvent("k-open", { bubbles: true }));
  }

  function close(el) {
    if (!el || !el.classList.contains("is-open")) return;
    el.classList.remove("is-open");
    drawerHost(el);
    stack = stack.filter(function (x) { return x !== el; });
    if (el._kScrim) {
      var s = el._kScrim; el._kScrim = null;
      s.classList.remove("is-open");
      setTimeout(function () { s.remove(); }, tokMs("--dur-fast", 150) + 20);
    }
    if (!stack.some(isModal)) document.documentElement.style.overflow = "";
    if (el._kTrigger) {
      if (!isModal(el)) el._kTrigger.setAttribute("aria-expanded", "false");
      if (document.contains(el._kTrigger)) el._kTrigger.focus({ preventScroll: true });
    }
    el.dispatchEvent(new CustomEvent("k-close", { bubbles: true }));
  }

  document.addEventListener("click", function (e) {
    stack.slice().forEach(function (el) {
      if (!isModal(el) && !el.contains(e.target) && !(el._kTrigger && el._kTrigger.contains(e.target))) close(el);
    });
    var t = e.target.closest("[data-k-open]");
    if (t) {
      var target = document.getElementById(t.getAttribute("data-k-open"));
      if (target) {
        e.preventDefault();
        if (target.classList.contains("is-open")) close(target); else open(target, t);
        return;
      }
    }
    var c = e.target.closest("[data-k-close], [data-k-confirm]");
    if (c) {
      var host = c.closest(".k-drawer, .k-dialog, .k-popover, .k-side");
      if (c.hasAttribute("data-k-confirm") && host) host.dispatchEvent(new CustomEvent("k-confirm", { bubbles: true, detail: { value: c.getAttribute("data-k-confirm") } }));
      if (host) { e.preventDefault(); close(host); }
      return;
    }
    var tt = e.target.closest("[data-k-toast]");
    if (tt) toast({ text: tt.getAttribute("data-k-toast"), action: tt.getAttribute("data-k-toast-action"), host: tt.closest("[data-k-toasts]") });
  });

  document.addEventListener("keydown", function (e) {
    var top = stack[stack.length - 1];
    if (!top) return;
    if (e.key === "Escape") { e.preventDefault(); close(top); return; }
    if (e.key === "Tab" && isModal(top)) {
      var f = focusables(top);
      if (!f.length) { e.preventDefault(); return; }
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && top.classList.contains("k-popover--menu")) {
      var items = Array.prototype.slice.call(top.querySelectorAll(".k-popover__item"));
      var i = items.indexOf(document.activeElement);
      if (items.length) { e.preventDefault(); items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus(); }
    }
  });

  var CHECK = '<svg class="k-icon k-toast__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';
  var ALERT = '<svg class="k-icon k-toast__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>';
  var X = '<svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  function region(host) {
    var scope = host || document.body;
    var r = scope.querySelector(":scope > .k-toasts");
    if (!r) {
      r = document.createElement("div");
      r.className = "k-toasts" + (host ? " k-embed" : "");
      r.setAttribute("role", "status");
      r.setAttribute("aria-live", "polite");
      scope.appendChild(r);
    }
    return r;
  }
  function toast(o) {
    o = o || {};
    var m = window.kMotion || {};
    var t = document.createElement("div");
    t.className = "k-toast k-on-dark" + (o.tone === "error" ? " k-toast--error" : "");
    t.innerHTML = (o.tone === "error" ? ALERT : CHECK) + '<span class="k-toast__text"></span>' +
      (o.action ? '<button class="k-toast__action" type="button"></button>' : "") +
      '<button class="k-icon-btn k-icon-btn--sm" type="button" aria-label="Dismiss notice">' + X + "</button>";
    t.querySelector(".k-toast__text").textContent = o.text || "";
    t.hidden = true;
    region(o.host).appendChild(t);
    if (m.show) m.show(t); else t.hidden = false;
    var left = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--toast-ms")) || 5000, started = Date.now(), timer = null;
    function done() { clearTimeout(timer); if (m.hide) { m.hide(t); setTimeout(function () { t.remove(); }, tokMs("--dur-fast", 150) + 50); } else t.remove(); }
    function run() { started = Date.now(); timer = setTimeout(done, left); }
    function pause() { clearTimeout(timer); left -= Date.now() - started; }
    t.addEventListener("mouseenter", pause); t.addEventListener("mouseleave", run);
    t.addEventListener("focusin", pause); t.addEventListener("focusout", run);
    t.querySelector(".k-icon-btn").addEventListener("click", done);
    var a = t.querySelector(".k-toast__action");
    if (a) { a.textContent = o.action; a.addEventListener("click", function () { if (o.onAction) o.onAction(); done(); }); }
    run();
    return t;
  }

  window.kOverlay = { open: open, close: close, toast: toast };
})();

(function () {
  "use strict";
  function values(group) {
    return Array.prototype.filter.call(group.querySelectorAll('.k-fchip[aria-pressed="true"]'), function (c) { return c.getAttribute("data-value"); })
      .map(function (c) { return c.getAttribute("data-value"); });
  }
  function emit(group) { group.dispatchEvent(new CustomEvent("k-filterchange", { bubbles: true, detail: { values: values(group) } })); }

  document.addEventListener("click", function (e) {
    var x = e.target.closest(".k-fchip__x");
    if (x) {
      var chip = x.closest(".k-fchip"), g = x.closest(".k-fchips");
      var m = window.kMotion;
      if (m && m.hide) { m.hide(chip); setTimeout(function () { chip.remove(); if (g) emit(g); }, 200); }
      else { chip.remove(); if (g) emit(g); }
      return;
    }
    var c = e.target.closest(".k-fchip[aria-pressed]");
    if (!c || c.disabled) return;
    var group = c.closest(".k-fchips");
    if (!group) return;
    var multi = group.getAttribute("data-k-select") === "multi";
    var on = c.getAttribute("aria-pressed") !== "true";
    if (multi) {
      c.setAttribute("aria-pressed", on ? "true" : "false");
    } else {
      if (!on) return;
      group.querySelectorAll(".k-fchip[aria-pressed]").forEach(function (o) { o.setAttribute("aria-pressed", o === c ? "true" : "false"); });
    }
    emit(group);
  });
  window.kFilterchip = { values: values };
})();

(function () {
  "use strict";
  function M() { return window.kMotion || { swap: function (el, t) { el.textContent = t; }, show: function (el) { el.hidden = false; }, hide: function (el) { el.hidden = true; }, filter: function (items, keep) { items.forEach(function (it, i) { it.hidden = !keep(it, i); }); } }; }
  function num(v) {
    var s = String(v).trim();
    var d = s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{2,4})$/);
    if (d) return new Date(+d[3] < 100 ? 2000 + +d[3] : +d[3], d[2] - 1, d[1]).getTime();
    var n = s.replace(/[^\d,.\-−]/g, "").replace(/−/g, "-").replace(/\./g, "").replace(",", ".");
    return n && !isNaN(parseFloat(n)) && /\d/.test(s) && !/[a-zA-ZäöüÄÖÜ]{3,}/.test(s.replace(/€|EUR|Std|Tsd/g, "")) ? parseFloat(n) : null;
  }

  function setup(root) {
    if (root._kDt) return;
    var table = root.querySelector(".k-dtable");
    if (!table) return;
    var tbody = table.tBodies[0];
    var st = root._kDt = { page: 0, size: parseInt(root.getAttribute("data-page-size"), 10) || 0, filter: [], q: "" };
    var key = root.getAttribute("data-k-filter-key") || "status";
    var empty = tbody.querySelector(".k-dtable__empty");
    var bulk = root.querySelector(".k-bulkbar");
    var filters = root.querySelector(".k-dtable-bar__filters");
    var count = root.querySelector(".k-bulkbar__count");
    var all = root.querySelector(".k-dtable__all");
    var info = root.querySelector(".k-pager__info");

    function rows() { return Array.prototype.filter.call(tbody.rows, function (r) { return !r.classList.contains("k-dtable__empty") && !r.classList.contains("k-dtable__load"); }); }
    function matches(r) {
      var okF = !st.filter.length || st.filter.indexOf(r.getAttribute("data-" + key)) > -1;
      var okQ = !st.q || r.textContent.toLowerCase().indexOf(st.q) > -1;
      return okF && okQ;
    }
    function render(instant) {
      var list = rows(), hit = list.filter(matches);
      var pages = st.size ? Math.max(1, Math.ceil(hit.length / st.size)) : 1;
      if (st.page > pages - 1) st.page = pages - 1;
      var from = st.size ? st.page * st.size : 0, to = st.size ? from + st.size : hit.length;
      var show = hit.slice(from, to);
      if (instant) { list.forEach(function (r) { r.hidden = show.indexOf(r) < 0; }); if (empty) empty.hidden = hit.length > 0; }
      else { M().filter(list, function (r) { return show.indexOf(r) > -1; }); if (empty) { if (hit.length) M().hide(empty); else M().show(empty); } }
      if (info) M().swap(info, hit.length ? (from + 1) + "–" + Math.min(to, hit.length) + " of " + hit.length : "0 of " + list.length);
      root.querySelectorAll("[data-k-page]").forEach(function (b) {
        var dir = b.getAttribute("data-k-page");
        b.disabled = dir === "prev" ? st.page === 0 : st.page >= pages - 1;
      });
      root.querySelectorAll(".k-pager__page").forEach(function (b, i) {
        b.hidden = i >= pages;
        if (i === st.page) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
      });
    }
    function selection() {
      var checks = Array.prototype.slice.call(tbody.querySelectorAll(".k-dtable__check"));
      var on = checks.filter(function (c) { return c.checked; });
      checks.forEach(function (c) { var tr = c.closest("tr"); if (tr) tr.classList.toggle("is-selected", c.checked); });
      if (all) { all.checked = on.length > 0 && on.length === checks.length; all.indeterminate = on.length > 0 && on.length < checks.length; }
      if (count) M().swap(count, on.length + " selected");
      if (bulk) {
        if (on.length) { if (filters) M().hide(filters); M().show(bulk); }
        else { M().hide(bulk); if (filters) M().show(filters); }
      }
    }
    function sort(th) {
      var dir = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
      table.querySelectorAll("th[aria-sort]").forEach(function (o) { if (o !== th) o.removeAttribute("aria-sort"); });
      th.setAttribute("aria-sort", dir);
      var idx = th.cellIndex, list = rows();
      var vals = list.map(function (r) { var c = r.cells[idx]; return c ? (c.getAttribute("data-sort") || c.textContent.trim()) : ""; });
      var numeric = vals.every(function (v) { return v === "" || num(v) !== null; });
      var order = list.map(function (r, i) { return { r: r, v: numeric ? (num(vals[i]) || 0) : vals[i].toLowerCase() }; });
      order.sort(function (a, b) { var x = a.v < b.v ? -1 : a.v > b.v ? 1 : 0; return dir === "ascending" ? x : -x; });
      order.forEach(function (o) { tbody.insertBefore(o.r, empty || null); });
      render();
    }

    root.addEventListener("click", function (e) {
      var s = e.target.closest(".k-dtable__sort");
      if (s) { sort(s.closest("th")); return; }
      var p = e.target.closest("[data-k-page]");
      if (p) { st.page += p.getAttribute("data-k-page") === "prev" ? -1 : 1; render(); return; }
      var pg = e.target.closest(".k-pager__page");
      if (pg) { st.page = Array.prototype.indexOf.call(root.querySelectorAll(".k-pager__page"), pg); render(); return; }
      if (e.target.closest("[data-k-bulk-clear]")) {
        tbody.querySelectorAll(".k-dtable__check").forEach(function (c) { c.checked = false; });
        selection();
        var first = root.querySelector(".k-dtable__all"); if (first) first.focus();
      }
    });
    root.addEventListener("change", function (e) {
      if (e.target === all) { tbody.querySelectorAll(".k-dtable__check").forEach(function (c) { if (!c.closest("tr").hidden) c.checked = all.checked; }); }
      if (e.target === all || e.target.classList.contains("k-dtable__check")) selection();
    });
    root.addEventListener("k-filterchange", function (e) { st.filter = e.detail.values; st.page = 0; render(); });
    var q = root.querySelector("input[data-k-dtable-search]");
    if (q) q.addEventListener("input", function () { st.q = q.value.trim().toLowerCase(); st.page = 0; render(); });
    if (bulk) bulk.hidden = true;
    render(true);
  }

  function loading(root, on) { var t = root.querySelector(".k-dtable"); if (t) t.setAttribute("aria-busy", on ? "true" : "false"); }
  function init(scope) { (scope || document).querySelectorAll("[data-k-dtable]").forEach(setup); }
  window.kDtable = { init: init, loading: loading };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { init(); });
  else init();
})();

(function () {
  "use strict";
  function slug(t) { return t.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "section"; }

  function build(toc, prose) {
    var list = toc.querySelector(".k-toc__list");
    if (!list || list.children.length) return;
    var cur = null, used = {};
    prose.querySelectorAll("h2, h3").forEach(function (h) {
      if (!h.id) { var s = slug(h.textContent), n = s, i = 2; while (used[n] || document.getElementById(n)) n = s + "-" + i++; h.id = n; }
      used[h.id] = 1;
      var a = document.createElement("a"); a.className = "k-toc__link"; a.href = "#" + h.id; a.textContent = h.textContent.trim();
      var li = document.createElement("li"); li.className = "k-toc__item"; li.appendChild(a);
      if (h.tagName === "H2" || !cur) { list.appendChild(li); cur = li; return; }
      var sub = cur.querySelector(".k-toc__sub ul");
      if (!sub) { var w = document.createElement("div"); w.className = "k-toc__sub"; sub = document.createElement("ul"); w.appendChild(sub); cur.appendChild(w); }
      sub.appendChild(li);
    });
  }

  function spy(toc) {
    var prose = document.querySelector(toc.getAttribute("data-k-toc") || ".k-prose");
    if (!prose) return;
    build(toc, prose);
    var links = Array.prototype.slice.call(toc.querySelectorAll(".k-toc__link"));
    var heads = links.map(function (a) { try { return document.querySelector(decodeURIComponent(a.hash)); } catch (e) { return null; } });
    var off = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--toc-sticky-top")) || 96;
    var last = -2, tick = false;
    function update() {
      tick = false;
      var idx = -1;
      heads.forEach(function (h, i) { if (h && h.getBoundingClientRect().top <= off + 24) idx = i; });
      if (idx === -1 && heads[0]) idx = 0;
      if (idx === last) return;
      last = idx;
      links.forEach(function (a, i) { if (i === idx) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
      toc.querySelectorAll(".k-toc__item.is-open").forEach(function (li) { li.classList.remove("is-open"); });
      var a = links[idx]; if (!a) return;
      var top = a.closest(".k-toc__list > .k-toc__item"); if (top) top.classList.add("is-open");
    }
    addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener("resize", update);
    update();
  }

  function postfilter(box) {
    box.addEventListener("k-filterchange", function (e) {
      var vals = (e.detail && e.detail.values) || [];
      var items = Array.prototype.slice.call(box.querySelectorAll(".k-postgrid > li[data-kategorie]"));
      function keep(li) { return !vals.length || vals.indexOf(li.getAttribute("data-kategorie")) >= 0; }
      if (window.kMotion && window.kMotion.filter) window.kMotion.filter(items, keep);
      else items.forEach(function (li) { li.hidden = !keep(li); });
    });
  }

  function init() {
    document.querySelectorAll(".k-toc[data-k-toc]").forEach(spy);
    document.querySelectorAll("[data-k-postfilter]").forEach(postfilter);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

(function () {
  'use strict';
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  function setupDismiss(btn) {
    var bar = btn.closest('[data-k-dismissable], .k-announce-bar');
    if (!bar) return;
    var key = 'k-zu:' + (btn.getAttribute('data-k-dismiss') || bar.id || 'leiste');
    if (store(key) === '1') { bar.hidden = true; return; }
    btn.addEventListener('click', function () {
      if (window.kMotion && window.kMotion.hide) window.kMotion.hide(bar); else bar.hidden = true;
      store(key, '1');
    });
  }

  function setupCtabar(bar) {
    if (!('IntersectionObserver' in window)) { bar.classList.add('is-shown'); return; }
    var after = document.querySelector(bar.getAttribute('data-k-ctabar-after') || 'main > :first-child, body > section:first-of-type');
    var hideSel = bar.getAttribute('data-k-ctabar-hide');
    var hides = hideSel ? document.querySelectorAll(hideSel) : [];
    var past = !after, inHide = 0;
    function set() { bar.classList.toggle('is-shown', past && inHide === 0); bar.setAttribute('aria-hidden', String(!(past && inHide === 0))); }
    if (after) new IntersectionObserver(function (en) { past = !en[0].isIntersecting && en[0].boundingClientRect.top < 0; set(); }).observe(after);
    if (hides.length) {
      var seen = new Map();
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (e) { seen.set(e.target, e.isIntersecting); });
        inHide = 0; seen.forEach(function (v) { if (v) inHide++; }); set();
      });
      Array.prototype.forEach.call(hides, function (h) { io.observe(h); });
    }
    set();
  }

  function setupLang() {
    document.addEventListener('click', function (e) {
      each('.k-lang[open]', function (d) { if (!d.contains(e.target)) d.removeAttribute('open'); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      each('.k-lang[open]', function (d) { d.removeAttribute('open'); var s = d.querySelector('summary'); if (s) s.focus(); });
    });
  }

  var FN = { min: Math.min, max: Math.max, round: Math.round };
  function evaluate(expr, vals) {
    var src = expr.replace(/[A-Za-z_]\w*/g, function (name) {
      if (FN[name]) return 'F.' + name;
      var v = vals[name];
      return '(' + (isFinite(v) ? v : 0) + ')';
    });
    if (!/^[\d\s+\-*/().,F.minaxroud]*$/.test(src)) return NaN;
    try { return Function('F', '"use strict";return (' + src + ');')(FN); } catch (e) { return NaN; }
  }
  function setupCalc(box) {
    var lang = document.documentElement.lang || undefined;
    var fields = box.querySelectorAll('input, select');
    var outs = box.querySelectorAll('[data-k-calc-out]');
    if (!outs.length) return;
    function num(el) {
      if (el.type === 'checkbox') return el.checked ? (parseFloat(el.value) || 1) : 0;
      var v = String(el.value).replace(/\s/g, '');
      if (/,\d{1,2}$/.test(v)) v = v.replace(/\./g, '').replace(',', '.'); else v = v.replace(/[.,](?=\d{3}\b)/g, '');
      return parseFloat(v) || 0;
    }
    function fmt(n, f) {
      if (!isFinite(n)) return '–';
      if (f === 'eur') return new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
      if (f === 'pct') return new Intl.NumberFormat(lang, { style: 'percent', maximumFractionDigits: 0 }).format(n);
      if (f === 'dec1') return new Intl.NumberFormat(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);
      return new Intl.NumberFormat(lang, { maximumFractionDigits: 0 }).format(n);
    }
    function update() {
      var vals = {};
      Array.prototype.forEach.call(fields, function (el) { var k = el.name || el.id; if (k) vals[k] = num(el); });
      Array.prototype.forEach.call(outs, function (o) {
        var t = fmt(evaluate(o.getAttribute('data-k-calc-out'), vals), o.getAttribute('data-k-calc-format')) + (o.getAttribute('data-k-calc-suffix') || '');
        if (o.textContent === t) return;
        o.textContent = t;
        o.classList.remove('is-changed'); void o.offsetWidth; o.classList.add('is-changed');
      });
      Array.prototype.forEach.call(box.querySelectorAll('.k-range-row'), function (row) {
        var r = row.querySelector('input[type=range]'), v = row.querySelector('.k-range-row__value');
        if (r && v && !v.hasAttribute('data-k-calc-out') && !v.hasAttribute('data-k-range-out')) v.textContent = new Intl.NumberFormat(lang).format(num(r)) + (v.getAttribute('data-suffix') || '');
      });
    }
    box.addEventListener('input', update);
    box.addEventListener('change', update);
    update();
  }

  function setupConsent(box) {
    var KEY = 'k-consent', ver = box.getAttribute('data-k-consent-version') || '1';
    var opts = box.querySelector('.k-consent__options'), checks = box.querySelectorAll('input[type=checkbox][name]');
    function lesen() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
    function melden(v) {
      var an = Object.keys(v.choice || {}).filter(function (k) { return v.choice[k]; });
      document.documentElement.setAttribute('data-k-consent', an.length ? an.join(' ') : 'necessary');
      document.dispatchEvent(new CustomEvent('k-consent', { detail: v }));
    }
    function zeigen() {
      var v = lesen();
      Array.prototype.forEach.call(checks, function (c) { c.checked = !!(v && v.choice && v.choice[c.name]); });
      box.hidden = false;
    }
    function speichern(art) {
      var wahl = {};
      Array.prototype.forEach.call(checks, function (c) { if (!c.disabled) wahl[c.name] = art === 'accept' ? true : art === 'reject' ? false : c.checked; });
      var v = { choice: wahl, time: new Date().toISOString(), version: ver };
      try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
      if (box.contains(document.activeElement)) document.activeElement.blur();
      box.hidden = true; if (opts) opts.hidden = true;
      melden(v);
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k-consent-act]'); if (!b) return;
      var a = b.getAttribute('data-k-consent-act');
      if (a === 'settings') {
        if (!opts) return;
        opts.hidden = !opts.hidden; b.setAttribute('aria-expanded', String(!opts.hidden));
        if (!opts.hidden) { var f = opts.querySelector('input:not([disabled])'); if (f) f.focus(); }
        return;
      }
      speichern(a);
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-k-consent-open]')) return;
      e.preventDefault(); zeigen(); var f = box.querySelector('button'); if (f) f.focus();
    });
    var v = lesen();
    if (v && v.version === ver) { box.hidden = true; melden(v); } else zeigen();
  }

  ready(function () {
    each('[data-k-dismiss]', setupDismiss);
    each('.k-ctabar', setupCtabar);
    if (document.querySelector('.k-lang')) setupLang();
    each('[data-k-calc]', setupCalc);
    each('.k-consent', setupConsent);
  });
})();

