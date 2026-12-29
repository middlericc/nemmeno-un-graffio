(function () {
  function telefono() { return innerWidth <= 760; }
  function dividi(parole, n) {
    if (n < 2 || parole.length < 2) return [parole.join(" ")];
    var meglio = null;
    for (var i = 1; i < parole.length; i++) {
      var prima = parole.slice(0, i).join(" "), resto = dividi(parole.slice(i), n - 1), r = [prima].concat(resto);
      var v = Math.max.apply(null, r.map(function (x) { return x.length; }));
      if (!meglio || v <= meglio.v) meglio = { v: v, r: r };
    }
    return meglio.r;
  }
  function componi(e, larga, righe) {
    if (!e) return;
    var testo = e.textContent.replace(/\s+/g, " ").trim(); if (!testo) return;
    var n = righe || +(e.dataset.righe || "1 2").split(" ")[telefono() ? 1 : 0], parole = testo.split(" ");
    var rr = dividi(parole, Math.min(n, parole.length));
    e.textContent = "";
    larga = larga || e.clientWidth;
    var pezzi = rr.map(function (r, i) {
      if (i) e.appendChild(document.createTextNode(" "));
      var s = document.createElement("span"); s.className = "riga"; s.textContent = r; s.style.fontSize = "200px"; e.appendChild(s); return s;
    });
    if (!larga) return;
    var w = pezzi.map(function (s) { return s.offsetWidth; });
    pezzi.forEach(function (s, i) {
      var tetto = e.tagName === "H1" && telefono() && !i ? innerWidth * .25 : innerHeight * .5;
      s.style.fontSize = Math.floor(Math.min(tetto, larga / w[i] * 200) * 10) / 10 + "px";
    });
  }
  function sigle() {
    document.querySelectorAll(".davvero p").forEach(function (p) {
      var m = /PLe, CAT4, SIL3|IP66/.exec(p.textContent); if (!m) return;
      var t = p.textContent, b = document.createElement("strong"); b.textContent = m[0];
      p.textContent = t.slice(0, m.index); p.appendChild(b);
      var coda = t.slice(m.index + m[0].length); if (coda !== ".") p.appendChild(document.createTextNode(coda));
    });
  }
  function tutti() {
    document.querySelectorAll("h1[data-titolo], h2[data-t]").forEach(function (e) { componi(e); });
    document.dispatchEvent(new Event("titoli"));
  }
  function carica() { return document.fonts ? document.fonts.load("100px Anton", "Aàè").catch(function () {}) : Promise.resolve(); }
  window.TITOLI = { componi: componi };
  document.addEventListener("scritta", function () { sigle(); tutti(); });
  document.addEventListener("DOMContentLoaded", function () {
    carica().then(tutti);
    var larga = innerWidth, alta = innerHeight;
    addEventListener("resize", function () {
      if (innerWidth === larga && (telefono() || innerHeight === alta)) return;
      larga = innerWidth; alta = innerHeight; tutti();
    });
  });
})();
