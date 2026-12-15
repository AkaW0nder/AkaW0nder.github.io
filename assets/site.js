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

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  setLang(initial);
})();
