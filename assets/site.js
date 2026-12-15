(function () {
  var root = document.documentElement;
  root.classList.add("js");
  var KEY = "kg-lang";

  function setLang(l) {
    root.lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === l ? "true" : "false");
    });
    var t = document.querySelector("meta[name='title-" + l + "']");
    if (t) document.title = t.content;
    startTyping();
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var initial = saved || ((navigator.language || "en").toLowerCase().indexOf("de") === 0 ? "de" : "en");

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang); });
  });

  // typing effect in hero
  var words = {
    de: ["iOS-Apps", "Android-Apps", "ruhige Interfaces", "Offline-first-Software", "Yi Jing & Astrologie"],
    en: ["iOS apps", "Android apps", "calm interfaces", "offline-first software", "Yi Jing & astrology"]
  };
  var timer = null;
  function startTyping() {
    var el = document.querySelector(".typed");
    if (!el) return;
    clearTimeout(timer);
    var list = words[root.lang] || words.en;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = list[0]; return; }
    var i = 0, j = 0, del = false;
    (function tick() {
      var w = list[i];
      el.textContent = w.slice(0, j);
      if (!del && j < w.length) { j++; timer = setTimeout(tick, 70); }
      else if (!del) { del = true; timer = setTimeout(tick, 1600); }
      else if (j > 0) { j--; timer = setTimeout(tick, 35); }
      else { del = false; i = (i + 1) % list.length; timer = setTimeout(tick, 300); }
    })();
  }

  // reveal on scroll
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  // hero motif: random start, glitch-swap to another random one every 30-60 s
  var motif = document.querySelector(".motif");
  if (motif) {
    var names = ["mullet-silhouette", "mullet-neon", "mullet-sun", "robot-android", "robot-retro", "robot-cyborg",
                 "orangutan", "cat", "orca", "island"];
    var base = motif.querySelector(".m-base"), ghostC = motif.querySelector(".m-c"), ghostO = motif.querySelector(".m-o");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var cur = Math.floor(Math.random() * names.length);
    var url = function (i) { return "assets/motifs/" + names[i] + ".svg"; };
    base.src = url(cur);
    var pick = function () { var n; do { n = Math.floor(Math.random() * names.length); } while (n === cur); return n; };
    var schedule = function () { setTimeout(swap, 30000 + Math.random() * 30000); };
    var swap = function () {
      var next = pick(), pre = new Image();
      pre.onload = function () {
        if (reduce) { base.src = url(next); cur = next; schedule(); return; }
        ghostC.src = ghostO.src = url(next);
        motif.classList.remove("swap"); void motif.offsetWidth; motif.classList.add("swap");
        setTimeout(function () { base.src = url(next); }, 360);
        setTimeout(function () { motif.classList.remove("swap"); cur = next; schedule(); }, 820);
      };
      pre.src = url(next);
    };
    schedule();

    // centre the motif exactly between the right edge of the hero text and the window edge
    var heroText = document.querySelector(".hero .wrap");
    var place = function () {
      if (window.innerWidth <= 820) { motif.style.left = ""; return; }
      var right = 0;
      heroText.querySelectorAll(".kicker > span, .lede, .cta .btn").forEach(function (el) {
        right = Math.max(right, el.getBoundingClientRect().right);
      });
      motif.style.left = Math.round((right + document.documentElement.clientWidth) / 2) + "px";
    };
    place();
    window.addEventListener("resize", place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  setLang(initial);
})();
