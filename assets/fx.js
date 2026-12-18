/*
 * Effets visuels ELECTIC — commun aux versions A, B et C.
 * Inclure avec : <script src=".../assets/fx.js" data-design="a|b|c" defer></script>
 * Les couleurs viennent des variables CSS de chaque page (variantes 1 et 2).
 */
(function () {
  var script = document.currentScript;
  var d = (script && script.dataset.design) || "a";
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && matchMedia("(pointer: fine)").matches;
  root.classList.add("fx", "fx-" + d);

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return [].slice.call((c || document).querySelectorAll(s)); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* ---------- Barre de progression de lecture ---------- */
  var bar = el("div", "fx-progress");
  document.body.appendChild(bar);
  function onScroll() {
    var h = document.documentElement;
    var max = (h.scrollHeight - h.clientHeight) || 1;
    bar.style.transform = "scaleX(" + Math.min(1, h.scrollTop / max) + ")";
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Extras propres à chaque design ---------- */
  if (d === "a") {
    // Fin du titre en dégradé animé
    var h1 = $(".hero h1");
    if (h1 && h1.innerHTML.indexOf("l'incorporation") > -1) {
      h1.innerHTML = h1.innerHTML.replace("l'incorporation de solutions.", '<span class="fx-grad">l\'incorporation de solutions.</span>');
    }
    // Halo qui suit la souris dans le hero
    var hero = $(".hero");
    if (hero) hero.appendChild(el("div", "fx-aurora", "<i></i><i></i><i></i>"));
    // Grand mot en filigrane
    var about = $(".about");
    if (about) about.appendChild(el("div", "fx-word", "ELECTIC"));
    var proc = $(".process");
    if (proc) proc.appendChild(el("div", "fx-word fx-word-light", "ELECTIC"));
  }

  if (d === "b") {
    // Pastilles flottantes autour de la forme du hero
    var blob = $(".blob");
    if (blob) {
      var wrap = el("div", "fx-blobwrap");
      blob.parentNode.insertBefore(wrap, blob);
      wrap.appendChild(blob);
      wrap.appendChild(el("div", "fx-ring"));
      wrap.appendChild(el("div", "fx-chip fx-chip1", "<b>48+</b><span>Projets réalisés</span>"));
      wrap.appendChild(el("div", "fx-chip fx-chip2", "<i></i><span>Solution Informatique</span>"));
      wrap.appendChild(el("div", "fx-chip fx-chip3", "<i></i><span>Solution Digital</span>"));
    }
    // Grande bande défilante après les chiffres clés
    var stats = $(".stats");
    if (stats) {
      var words = ["ELECTIC", "Solution Informatique", "Solution Digital", "Maintenance", "Intégrateur de solution"];
      var line = words.map(function (w, i) { return '<span class="' + (i % 2 ? "o" : "") + '">' + w + "</span><em>✦</em>"; }).join("");
      var band = el("div", "fx-band", '<div class="fx-band-track">' + line + line + "</div>");
      band.setAttribute("aria-hidden", "true");
      stats.parentNode.insertBefore(band, stats.nextSibling);
    }
  }

  if (d === "c") {
    // Ligne de terminal qui tape les métiers
    var lead = $(".hero .lead");
    if (lead) {
      var term = el("div", "fx-term", '<span class="p">&gt;</span> <span class="t"></span><span class="c"></span>');
      term.setAttribute("aria-hidden", "true");
      lead.parentNode.insertBefore(term, lead.nextSibling);
      var items = ["Solution Informatique", "Solution Digital", "Maintenance", "48 projets réalisés", "Disponible 24h/24 et 7j/7"];
      var t = $(".t", term), wi = 0, ci = 0, del = false;
      if (reduce) { t.textContent = items[0]; }
      else (function tick() {
        var w = items[wi];
        t.textContent = w.slice(0, ci);
        if (!del && ci < w.length) { ci++; setTimeout(tick, 55); }
        else if (!del) { del = true; setTimeout(tick, 1600); }
        else if (ci > 0) { ci--; setTimeout(tick, 25); }
        else { del = false; wi = (wi + 1) % items.length; setTimeout(tick, 300); }
      })();
    }
    // Sol quadrillé en perspective
    var heroC = $(".hero");
    if (heroC) heroC.appendChild(el("div", "fx-floor"));
    // Halo lumineux qui suit la souris
    if (fine && !reduce) {
      var spot = el("div", "fx-spot");
      document.body.appendChild(spot);
      addEventListener("pointermove", function (e) {
        spot.style.setProperty("--x", e.clientX + "px");
        spot.style.setProperty("--y", e.clientY + "px");
      }, { passive: true });
    }
  }

  /* ---------- Apparition au défilement ---------- */
  var revealSel = {
    a: ".about .section-title, .about p, .about-visual, .services .head > *, .card, .provider .container > *, .process .head > *, .step, .cta .box, .f-grid > div",
    b: ".services .head > *, .card, .about .container > *, .consult .container > *, .welcome .container > *, .stat, .process .tag, .process .title, .step, .provider .box, .brands .title, .brand",
    c: ".about .grid > *, .head > *, .svc, .provider .wrap > *, .step, .consult .card, .clients li, .f-grid > div"
  }[d];
  if (!reduce) {
    var pending = $$(revealSel).filter(function (e) { return !e.closest(".hero") && !e.closest("header"); });
    pending.forEach(function (e, i) { e.classList.add("fx-r"); e.style.animationDelay = (i % 4) * 90 + "ms"; });
    // Vérification directe de la position (plus fiable que IntersectionObserver ici)
    var ticking = false;
    function reveal() {
      ticking = false;
      var limit = window.innerHeight * 0.92;
      pending = pending.filter(function (e) {
        var r = e.getBoundingClientRect();
        if (r.top < limit && r.bottom > 0) { e.classList.add("fx-in"); return false; }
        if (r.bottom <= 0) { e.classList.add("fx-in"); e.style.animationDelay = "0ms"; return false; }
        return true;
      });
      if (!pending.length) { removeEventListener("scroll", onReveal); removeEventListener("resize", onReveal); }
    }
    function onReveal() { if (!ticking) { ticking = true; requestAnimationFrame(reveal); } }
    addEventListener("scroll", onReveal, { passive: true });
    addEventListener("resize", onReveal);
    addEventListener("load", reveal);
    reveal();
  }

  /* ---------- Halo qui suit la souris sur les cartes ---------- */
  if (fine) {
    $$(".card, .step, .stat, .brand, .unit, .svc").forEach(function (c) {
      c.classList.add("fx-spotlight");
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px");
        c.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ---------- Inclinaison 3D des visuels du hero ---------- */
  if (fine && !reduce) {
    var tiltSel = { a: ".hero-visual .screen", b: ".fx-blobwrap", c: ".hero .units" }[d];
    $$(tiltSel).forEach(function (t) {
      var zone = t.closest("section") || t;
      zone.addEventListener("pointermove", function (e) {
        var r = t.getBoundingClientRect();
        var x = (e.clientX - (r.left + r.width / 2)) / r.width;
        var y = (e.clientY - (r.top + r.height / 2)) / r.height;
        t.style.transform = "perspective(900px) rotateY(" + (x * 10).toFixed(2) + "deg) rotateX(" + (-y * 8).toFixed(2) + "deg)";
      });
      zone.addEventListener("pointerleave", function () { t.style.transform = ""; });
    });
    if (d === "a") {
      var heroA = $(".hero");
      if (heroA) heroA.addEventListener("pointermove", function (e) {
        var r = heroA.getBoundingClientRect();
        heroA.style.setProperty("--hx", ((e.clientX - r.left) / r.width * 100) + "%");
        heroA.style.setProperty("--hy", ((e.clientY - r.top) / r.height * 100) + "%");
      });
    }
  }
})();
