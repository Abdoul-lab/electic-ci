/*
 * Sélecteur de versions du site ELECTIC.
 * Pour ajouter une version : créer le dossier versions/<id>/index.html,
 * y inclure <script src="../../versions.js" defer></script>,
 * puis ajouter une ligne dans VERSIONS ci-dessous.
 */
(function () {
  var VERSIONS = [
    { id: "a1", label: "A1", note: "A · Reconstruction 2024 — bleu d'origine", path: "" },
    { id: "a2", label: "A2", note: "A · Reconstruction 2024 — bleu du logo", path: "versions/a2/" },
    { id: "b1", label: "B1", note: "B · Style Tronix — bleu d'origine", path: "versions/b1/" },
    { id: "b2", label: "B2", note: "B · Style Tronix — bleu du logo", path: "versions/b2/" },
    { id: "c1", label: "C1", note: "C · Circuit bleu — bleu d'origine", path: "versions/c1/" },
    { id: "c2", label: "C2", note: "C · Circuit bleu — bleu du logo", path: "versions/c2/" }
  ];

  var script = document.currentScript;
  var root = new URL(".", script.src).href; // dossier racine du site
  var here = location.href.split("#")[0].split("?")[0].replace(/index\.html$/, "");
  var current = VERSIONS[0];
  VERSIONS.forEach(function (v) { if (here === root + v.path) current = v; });

  var css = "" +
    "#vswitch{display:block!important;visibility:visible!important;position:fixed;left:16px;bottom:16px;z-index:2147483647;font:500 13px/1.3 system-ui,-apple-system,Segoe UI,sans-serif;color:#fff}" +
    "#vswitch *{box-sizing:border-box}" +
    "#vswitch .vs-bar{display:flex;align-items:center;gap:4px;background:rgba(11,21,48,.92);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:4px;box-shadow:0 10px 30px rgba(0,0,0,.35)}" +
    "#vswitch .vs-title{padding:0 8px 0 10px;color:#9aabdd;font-weight:700;letter-spacing:.5px;text-transform:uppercase;font-size:11px}" +
    "#vswitch a{all:unset;cursor:pointer;padding:7px 12px;border-radius:999px;color:#dbe2f2;white-space:nowrap;transition:background .15s}" +
    "#vswitch a:hover{background:rgba(255,255,255,.12)}" +
    "#vswitch a[aria-current=page]{background:#3853a4;color:#fff}" +
    "#vswitch a:focus-visible{outline:2px solid #9aabdd}" +
    "#vswitch .vs-x{padding:7px 10px;color:#8a96a3}" +
    "#vswitch.min .vs-bar>a:not(.vs-x){display:none}" +
    "@media(max-width:640px){#vswitch{left:8px;right:8px}#vswitch .vs-bar{overflow-x:auto;justify-content:space-between}#vswitch a{padding:7px 9px}#vswitch .vs-title{padding:0 2px 0 8px;font-size:10px}}" +
    "@media print{#vswitch{display:none!important}}";

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  // div (et non nav) : les pages masquent leurs <nav> sur mobile
  var box = document.createElement("div");
  box.id = "vswitch";
  box.setAttribute("role", "navigation");
  box.setAttribute("aria-label", "Versions du site");
  var bar = document.createElement("div");
  bar.className = "vs-bar";
  var title = document.createElement("span");
  title.className = "vs-title";
  title.textContent = "Versions";
  bar.appendChild(title);

  VERSIONS.forEach(function (v) {
    var a = document.createElement("a");
    a.href = root + v.path;
    a.textContent = v.label;
    a.title = v.note;
    if (v === current) a.setAttribute("aria-current", "page");
    if (/1$/.test(v.id) && v !== VERSIONS[0]) a.style.marginLeft = "10px"; // sépare A | B | C
    bar.appendChild(a);
  });

  var toggle = document.createElement("a");
  toggle.className = "vs-x";
  toggle.href = "#";
  toggle.title = "Réduire / afficher";
  function setMin(min) {
    box.classList.toggle("min", min);
    toggle.textContent = min ? "▸" : "◂";
    try { localStorage.setItem("vswitch-min", min ? "1" : "0"); } catch (e) {}
  }
  toggle.addEventListener("click", function (e) { e.preventDefault(); setMin(!box.classList.contains("min")); });
  bar.appendChild(toggle);

  box.appendChild(bar);
  // Espace en bas de page pour que le bandeau ne cache pas le pied de page
  var spacer = document.createElement("div");
  spacer.setAttribute("aria-hidden", "true");
  spacer.style.cssText = "height:64px;flex-shrink:0;background:inherit";
  document.body.appendChild(spacer);
  document.body.appendChild(box);
  var saved = null;
  try { saved = localStorage.getItem("vswitch-min"); } catch (e) {}
  setMin(saved === "1");
})();
