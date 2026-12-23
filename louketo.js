/* Louketo - έκδοση 23-12-2026
   Κοινό λουκέτο για όλες τις εφαρμογές. Ποιες κλειδώνουν το λέει το αρχείο KLEIDOMA.txt (ΝΑΙ / ΟΧΙ).
   Στις ανοιχτές εφαρμογές δεν εμφανίζει τίποτα. */
(function () {
  if (window.__louketo) return;
  window.__louketo = true;

  var S = document.currentScript;
  if (!S) return;
  var onoma = S.getAttribute("data-app") || "";
  /* Το InnerLife έχει το ίδιο αρχείο σε τρεις διευθύνσεις */
  if (onoma === "InnerLife") {
    if (/innerlife-4all/i.test(location.hostname)) onoma = "InnerLife 4all";
    else if (/innerlight-4all/i.test(location.hostname)) onoma = "InnerLight 4all";
  }
  if (!onoma) return;

  var LISTA = "https://raw.githubusercontent.com/Christos1354/ypografi/main/KLEIDOMA.txt";
  var SOSTO = "15pv69s";   /* αποτύπωμα του κωδικού, όχι ο ίδιος ο κωδικός */
  var K_OK = "louketo-ok", K_KAT = "louketo-katastasi";

  function H(t) { var h = 2166136261; t = "louketo:" + t; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function apla(t) { return t.normalize("NFD").replace(/[\u0300-\u036f\s]/g, "").toLowerCase().replace(/ς/g, "σ"); }

  /* true = κλειδωμένη, false = ανοιχτή, null = δεν γράφει κάτι καθαρό */
  function diavase(txt) {
    var r = null;
    txt.split(/\r?\n/).forEach(function (g) {
      g = g.replace(/#.*/, "");
      var i = g.lastIndexOf("=");
      if (i < 0 || apla(g.slice(0, i)) !== apla(onoma)) return;
      var v = apla(g.slice(i + 1));
      if (/^(οχι|oxi|ohi|no|νο)$/.test(v)) r = false;
      else if (/^(ναι|nai|yes)$/.test(v) || (/^[νn][αa][ιi]$/.test(v))) r = true;
      else if (/^[οo][χx][ιi]$/.test(v)) r = false;
    });
    return r;
  }

  var pyli = null, palio = "", anoikse = false;
  function ksekleidoto() { return anoikse || get(K_OK) === SOSTO; }

  function kleidose() {
    if (pyli || ksekleidoto()) return;
    if (!document.body) { document.addEventListener("DOMContentLoaded", function () { if (thelo) kleidose(); }); return; }
    pyli = document.createElement("div");
    pyli.id = "louketo-pyli";
    pyli.className = "notranslate";
    pyli.setAttribute("translate", "no");
    pyli.setAttribute("data-no-translate", "1");
    pyli.style.cssText = "all:initial;position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483647;display:block";
    var r = pyli.attachShadow({ mode: "open" });
    r.innerHTML =
      "<style>*{box-sizing:border-box}.f{position:absolute;inset:0;overflow:auto;background:#1b2340;color:#fff;display:flex;padding:16px;" +
      "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;text-align:center}" +
      ".k{margin:auto;display:flex;flex-direction:column;align-items:center;gap:16px;max-width:100%}" +
      ".l{font-size:60px;line-height:1}.o{font-size:30px;font-weight:800;color:#e8b84a}.t{font-size:22px;line-height:1.35}" +
      "input{font-size:40px;width:220px;text-align:center;padding:10px;border-radius:16px;border:3px solid #e8b84a;letter-spacing:8px;background:#fff;color:#111}" +
      "button{font-size:26px;font-weight:800;padding:14px 40px;border-radius:16px;border:0;background:#e8b84a;color:#1b2340;cursor:pointer;font-family:inherit}" +
      ".e{font-size:17px;color:#c9cfe4;margin-top:-10px}.m{font-size:21px;color:#ffb0a4;min-height:28px}" +
      "@media (max-height:480px){.k{gap:8px}.l{font-size:34px}.o{font-size:24px}.t{font-size:18px}input{font-size:28px;padding:6px}button{font-size:21px;padding:9px 30px}}</style>" +
      '<div class="f"><form class="k"><div class="l">🔒</div><div class="o"></div><div class="t"></div><div class="e">Enter the code to open</div>' +
      '<input type="password" inputmode="numeric" autocomplete="off"><button type="submit"></button><div class="m" role="alert"></div></form></div>';
    var q = function (s) { return r.querySelector(s); };
    q(".o").textContent = onoma;
    q(".t").textContent = "Γράψε τον κωδικό για να ανοίξει";
    q("input").setAttribute("aria-label", "Κωδικός · Code");
    q("button").textContent = "Άνοιγμα";
    q("form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (H(q("input").value.trim()) === SOSTO) { anoikse = true; set(K_OK, SOSTO); vgale(); }
      else { q(".m").textContent = "Λάθος κωδικός. Δοκίμασε ξανά."; q("input").value = ""; q("input").focus(); }
    });
    /* τα πλήκτρα δεν περνούν στην εφαρμογή από πίσω */
    ["keydown", "keyup", "keypress"].forEach(function (n) { pyli.addEventListener(n, function (e) { e.stopPropagation(); }); });
    palio = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.appendChild(pyli);
    setTimeout(function () { try { q("input").focus(); } catch (e) {} }, 300);
  }
  function vgale() {
    if (!pyli) return;
    pyli.remove(); pyli = null;
    document.documentElement.style.overflow = palio;
  }

  /* Ξεκινά με ό,τι ήξερε την τελευταία φορά, μετά ρωτά τον κατάλογο. */
  var kat = get(K_KAT);
  var thelo = kat ? kat === "NAI" : S.getAttribute("data-arxika") === "NAI";
  if (thelo) kleidose();
  function rota() {
    fetch(LISTA, { cache: "no-cache" }).then(function (x) { return x.ok ? x.text() : ""; }).then(function (t) {
      var v = diavase(t);
      if (v === null) return;
      thelo = v; set(K_KAT, v ? "NAI" : "OXI");
      if (v) kleidose(); else vgale();
    }).catch(function () {});
  }
  rota();
})();
