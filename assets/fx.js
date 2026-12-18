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

  /* ---------- Bouton « haut de page » (toutes versions) ---------- */
  $$(".totop").forEach(function (o) { o.remove(); });
  var top = el("a", "fx-top",
    '<svg class="ring" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27"/><circle class="v" cx="30" cy="30" r="27"/></svg>' +
    '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>');
  top.href = "#";
  top.setAttribute("aria-label", "Haut de page");
  top.addEventListener("click", function (e) { e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  document.body.appendChild(top);
  var ringV = $(".ring .v", top), RING = 2 * Math.PI * 27;
  ringV.style.strokeDasharray = RING;
  // Se place au-dessus de la barre « Versions » quand elle passe dessous (mobile)
  function placeTop() {
    var b = 20, vs = document.getElementById("vswitch");
    if (vs) {
      var r = vs.getBoundingClientRect();
      if (r.height && r.right > innerWidth - 20 - 56 - 8) b = Math.max(20, innerHeight - r.top + 12);
    }
    top.style.bottom = b + "px";
  }
  function onScroll() {
    var h = document.documentElement;
    var p = Math.min(1, h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1));
    ringV.style.strokeDashoffset = RING * (1 - p);
    top.classList.toggle("show", h.scrollTop > 500);
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", placeTop);
  document.addEventListener("DOMContentLoaded", function () {
    placeTop();
    var vs = document.getElementById("vswitch");
    if (vs && window.ResizeObserver) new ResizeObserver(placeTop).observe(vs);
  });
  onScroll(); placeTop();

  /* ---------- Sommaire : titre de la partie en cours, en grand ---------- */
  var LABELS = {
    a: [["#apropos", "Qui sommes-nous"], ["#services", "Nos solutions & services"], [".provider", "Fournisseur de solutions"], [".process", "Notre cycle de travail"], ["#devis", "Besoin d'une consultation ?"], [".clients", "Nos clients"], ["footer", "Contact"]],
    b: [["#services", "Nos solutions & services"], ["#apropos", "Qui sommes-nous"], ["#devis", "Besoin d'une consultation ?"], [".welcome", "Fournisseur de solutions"], [".stats", "ELECTIC en chiffres"], [".process", "Notre cycle de travail"], [".provider", "L'intégration informatique"], [".brands", "Nos clients"], ["footer", "Contact"]],
    c: [["#apropos", "Qui sommes-nous"], ["#services", "Nos solutions & services"], [".provider", "Fournisseur de solutions"], [".process", "Notre cycle de travail"], ["#devis", "Besoin d'une consultation ?"], [".clients", "Nos clients"], ["footer", "Contact"]]
  }[d];
  var chapters = LABELS.map(function (l) { return { el: $(l[0]), label: l[1] }; }).filter(function (c) { return c.el; });
  var heroEl = $(".hero");
  if (chapters.length) {
    var logoImg = $(".brandlogo img");
    var chap = el("div", "fx-chap",
      '<div class="in">' +
        '<a class="lg" href="#" aria-label="Haut de page"><img alt="" src="' + (logoImg ? logoImg.getAttribute("src") : "") + '"></a>' +
        '<span class="num"></span><span class="sep"></span>' +
        '<div class="stage"></div>' +
        '<div class="dots"></div>' +
        '<button class="mn" type="button" aria-label="Sommaire" aria-expanded="false"><i></i><i></i><i></i></button>' +
      '</div><i class="line"></i><div class="panel"></div>');
    document.body.appendChild(chap);
    var h2 = $("section h2");
    if (h2) chap.style.setProperty("--fx-ff", getComputedStyle(h2).fontFamily);
    var stage = $(".stage", chap), numEl = $(".num", chap), line = $(".line", chap),
        dots = $(".dots", chap), panel = $(".panel", chap), mn = $(".mn", chap);
    // En-tête d'origine : s'efface quand la barre sommaire prend le relais
    var header = $("header.main") || $("header");
    if (header) header.classList.add("fx-hdr");
    var cur = -1, offset = 64;
    function n2(i) { return (i < 9 ? "0" : "") + (i + 1); }
    function go(c) {
      closePanel();
      scrollTo({ top: c.el.getBoundingClientRect().top + scrollY - offset + 2, behavior: reduce ? "auto" : "smooth" });
    }
    function closePanel() { chap.classList.remove("open"); mn.setAttribute("aria-expanded", "false"); }
    mn.addEventListener("click", function () {
      var o = chap.classList.toggle("open");
      mn.setAttribute("aria-expanded", o ? "true" : "false");
    });
    document.addEventListener("click", function (e) { if (!chap.contains(e.target)) closePanel(); });
    $(".lg", chap).addEventListener("click", function (e) { e.preventDefault(); closePanel(); scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
    chapters.forEach(function (c, i) {
      var b = el("button", "", "<span>" + c.label + "</span>");
      b.type = "button"; b.setAttribute("aria-label", c.label);
      b.addEventListener("click", function () { go(c); });
      dots.appendChild(b);
      var r = el("button", "", "<em>" + n2(i) + "</em>" + c.label);
      r.type = "button";
      r.addEventListener("click", function () { go(c); });
      panel.appendChild(r);
    });
    // Réduit la taille du titre pour qu'il tienne en entier dans la barre
    function fit(t) {
      t.style.fontSize = "";
      var w = stage.clientWidth, sw = t.scrollWidth;
      if (w && sw > w) t.style.fontSize = Math.max(15, parseFloat(getComputedStyle(t).fontSize) * (w - 4) / sw) + "px";
    }
    addEventListener("resize", function () { var t = $(".ttl", stage); if (t) fit(t); });
    var outs = [];
    function setTitle(i, down) {
      // Un seul titre sortant à la fois : les précédents sont retirés tout de suite
      outs.forEach(function (o) { o.remove(); }); outs = [];
      var old = $(".ttl", stage);
      var t = el("span", "ttl", chapters[i].label);
      stage.appendChild(t);
      fit(t);
      numEl.textContent = n2(i) + " / " + n2(chapters.length - 1);
      [].forEach.call(dots.children, function (b, k) { b.classList.toggle("on", k === i); });
      [].forEach.call(panel.children, function (b, k) { b.classList.toggle("on", k === i); });
      if (!old) return;
      old.classList.remove("ttl"); old.classList.add("ttl-out");
      if (reduce || !t.animate) { old.remove(); return; }
      outs.push(old);
      var big = "scale(1.5)", small = "scale(.5)";
      t.animate([{ opacity: 0, transform: down ? small : big, filter: "blur(8px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }],
        { duration: 600, easing: "cubic-bezier(.2,.8,.2,1)" });
      old.animate([{ opacity: 1, transform: "none", filter: "blur(0)" }, { opacity: 0, transform: down ? big : small, filter: "blur(8px)" }],
        { duration: 450, easing: "cubic-bezier(.4,0,.6,1)", fill: "forwards" }).onfinish = function () { old.remove(); };
    }
    var tick2 = false;
    function updateChap() {
      tick2 = false;
      offset = chap.offsetHeight;
      root.style.setProperty("--fx-off", offset + "px");
      var probe = offset + innerHeight * 0.35;
      var showIt = heroEl ? heroEl.getBoundingClientRect().bottom < offset + 40 : scrollY > 300;
      if (chap.classList.contains("show") !== showIt) {
        chap.classList.toggle("show", showIt);
        root.classList.toggle("fx-chap-on", showIt);
        if (!showIt) closePanel();
      }
      var i = 0;
      chapters.forEach(function (c, k) { if (c.el.getBoundingClientRect().top <= probe) i = k; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) i = chapters.length - 1;
      if (i !== cur) { setTitle(i, i > cur); cur = i; }
      var r = chapters[i].el.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, (probe - r.top) / (r.height || 1)));
      line.style.transform = "scaleX(" + p.toFixed(3) + ")";
    }
    function onChap() { if (!tick2) { tick2 = true; requestAnimationFrame(updateChap); } }
    addEventListener("scroll", onChap, { passive: true });
    addEventListener("resize", onChap);
    addEventListener("load", onChap);
    updateChap();
  }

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
