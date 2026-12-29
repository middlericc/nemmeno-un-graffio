(function () {
  var PARETE = {
    mondo_7: [0, 14, 66], mondo_2: [78, 0, 22], mondo_1: [67.2, 16, 32.8], mondo_6: [67.2, 42, 27],
    luce_2: [0, 69, 70], luce_1: [71.2, 73, 24],
    costume_7: [0, 111, 48], costume_8: [49.2, 124, 34], costume_1: [84.4, 128, 15.6], costume_6: [84.4, 151.2, 12], costume_3: [9, 157.6, 20], costume_4: [30.2, 157.6, 17.8],
    regia_4: [0, 186, 100], luce_4: [0, 243.7, 56], regia_3: [57.2, 243.7, 30], regia_2: [57.2, 261.8, 20], regia_1: [78.4, 261.8, 18],
    colpo_2: [22, 293, 78], colpo_1: [0, 303, 20.8],
    tele_2: [0, 355, 52], tele_3: [64, 340, 36], tele_4: [53.2, 361.5, 46.8]
  };
  var PAROLE = { mondo: [0, 14, 44], luce: [0, 69, 62], personaggi: [49.2, 124, 46], regia: [52, 186, 44], colpo: [0, 293, 80], telecomando: [0, 355, 60] };
  var VOCI = {
    it: { tutto: "Tutto", chiudi: "Chiudi", prima: "Immagine precedente", dopo: "Immagine successiva", gruppi: "Gruppi" },
    en: { tutto: "All", chiudi: "Close", prima: "Previous image", dopo: "Next image", gruppi: "Groups" }
  };
  var STRETTO = 1000;
  var MOLLA = "cubic-bezier(.2,.75,.15,1)";
  var ferma = matchMedia("(prefers-reduced-motion: reduce)");
  document.addEventListener("DOMContentLoaded", function () {
    var sez = document.getElementById("moodboard"), dati = window.MOODBOARD;
    if (!sez || !dati) return;
    var scelto = "", attiva = null, tocco = false, eraAttiva = false, aperta = -1, W = 0, attesa = 0;
    function nuovo(tag, classe, dentro) {
      var e = document.createElement(tag); if (classe) e.className = classe;
      if (tag === "button") e.type = "button";
      if (dentro) dentro.appendChild(e); return e;
    }
    function lingua() { return document.documentElement.lang === "en" ? "en" : "it"; }
    function crediti(d) { var l = lingua(); return d.tipo === "studio" ? d.titolo[l] + ". " + d.credito[l] : d.credito[l]; }
    var h2 = nuovo("h2", "", sez), capo = nuovo("div", "mb-capo", sez), intro = nuovo("p", "", capo);
    var legenda = nuovo("div", "mb-legenda", capo), chiavi = ["studio", "riferimento"].map(function (t) {
      var b = nuovo("button", "mb-chiave mb-" + t, legenda); b.dataset.tipo = t; return b;
    });
    var barra = nuovo("div", "mb-barra", sez); barra.setAttribute("role", "group");
    var tasti = [""].concat(dati.gruppi.map(function (g) { return g.id; })).map(function (id) {
      var b = nuovo("button", "", barra); b.dataset.gruppo = id; return b;
    });
    var bacheca = nuovo("div", "mb-bacheca", sez), tavole = [], testi = [];
    dati.gruppi.forEach(function (g) {
      var t = nuovo("div", "mb-testo", bacheca), b = nuovo("button", "", nuovo("h3", "", t)), p = nuovo("p", "", t);
      b.dataset.gruppo = g.id;
      testi.push({ e: t, id: g.id, b: b, p: p, x: 0, y: 0, w: 1 });
      g.immagini.forEach(function (d, i) {
        var f = nuovo("figure", "mb-" + d.tipo + (i ? "" : " mb-guida") + (d.licenza ? " mb-licenza" : ""), bacheca);
        var a = nuovo("button", "mb-apri", f), im = nuovo("img", "", nuovo("span", "mb-cornice", a)), did = nuovo("figcaption", "", f);
        im.src = d.file; im.width = d.w; im.height = d.h; im.alt = "";
        tavole.push({ e: f, a: a, did: did, d: d, r: d.w / d.h, id: g.id, x: 0, y: 0, w: 1 });
      });
    });
    var luce = nuovo("dialog", "mb-luce", sez), scena = nuovo("div", "mb-scena", luce), grande = nuovo("img", "", scena);
    var sotto = nuovo("div", "mb-sotto", luce), dida = nuovo("p", "", sotto), testoDida = nuovo("span", "", dida), fonte = nuovo("a", "", dida), conto = nuovo("span", "mb-conto", sotto);
    luce.tabIndex = -1; fonte.target = "_blank"; fonte.rel = "noopener";
    function freccia(classe, via) {
      var b = nuovo("button", classe, luce);
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + via + '"/></svg>'; return b;
    }
    var bPrima = freccia("mb-prima", "M15 4l-8 8 8 8"), bDopo = freccia("mb-dopo", "M9 4l8 8-8 8"), bChiudi = freccia("mb-chiudi", "M5 5l14 14M19 5L5 19");
    function scrivi() {
      var l = lingua(), t = window.TESTI[l], v = VOCI[l], g = t.aspettarsi.gruppi, m = t.minori || {};
      h2.textContent = t.aspettarsi.titolo; if (window.TITOLI) window.TITOLI.componi(h2); intro.textContent = t.aspettarsi.testo;
      chiavi[0].textContent = m.legendaStudio || dati.etichette.studio[l];
      chiavi[1].textContent = m.legendaRif || dati.etichette.riferimento[l];
      barra.setAttribute("aria-label", v.gruppi);
      tasti.forEach(function (b) { b.textContent = b.dataset.gruppo ? g[b.dataset.gruppo].titolo : v.tutto; });
      testi.forEach(function (x) { x.b.textContent = g[x.id].titolo; x.p.textContent = g[x.id].riga; });
      tavole.forEach(function (x) { x.did.textContent = crediti(x.d); x.a.setAttribute("aria-label", crediti(x.d)); });
      bPrima.setAttribute("aria-label", v.prima); bDopo.setAttribute("aria-label", v.dopo); bChiudi.setAttribute("aria-label", v.chiudi);
      if (aperta >= 0) mostra(aperta);
    }
    function poco() { return sez.clientWidth < STRETTO; }
    function del(id) { return function (t) { return t.id === id; }; }
    function somma(a) { return a.reduce(function (s, h) { return s + h; }, 0); }
    function metti(t, x, y, w) { t.nx = x; t.ny = y; t.nw = w; return w / (t.r || 1); }
    function parola(t, x, y, w, piede) {
      t.e.style.width = w + "px";
      if (window.TITOLI) window.TITOLI.componi(t.b, scelto ? Math.min(w, Math.max(300, W * .4)) : w, poco() && !scelto && t.b.textContent.length > 16 ? 2 : 1);
      var r = t.b.querySelector(".riga"), taglio = scelto || !r ? 0 : parseFloat(r.style.fontSize) * (parseFloat(getComputedStyle(t.b).getPropertyValue("--taglio")) || 0);
      var h = t.e.offsetHeight - taglio;
      metti(t, x, piede ? y - h : y, w); return h;
    }
    function righe(voci, larga, gap, voto) {
      var meglio = null, n = voci.length;
      for (var k = 0; k < 1 << (n - 1); k++) {
        var rr = [[]];
        voci.forEach(function (v, i) { rr[rr.length - 1].push(v); if (i < n - 1 && k >> i & 1) rr.push([]); });
        var alte = rr.map(function (r) {
          var h = (larga - gap * (r.length - 1)) / r.reduce(function (s, v) { return s + v.r; }, 0);
          return Math.min.apply(null, [h].concat(r.map(function (v) { return v.d.h; })));
        });
        var p = voto(alte); if (!meglio || p < meglio.p) meglio = { p: p, rr: rr, alte: alte };
      }
      return meglio;
    }
    function gruppoStretto(id, y, m, gap) {
      var voci = tavole.filter(del(id)), guida = voci.shift();
      y += parola(testi.filter(del(id))[0], m, y, Math.min(W - 2 * m, 620));
      y += metti(guida, 0, y, W) + gap;
      if (!voci.length) return y;
      var voluta = W * .4, q = righe(voci, W - m, gap, function (a) { return somma(a.map(function (h) { return Math.pow(Math.log(h / voluta), 2); })); });
      q.rr.forEach(function (r, i) {
        var x = i % 2 ? 0 : m, h = q.alte[i], lic = 0;
        r.forEach(function (t) { metti(t, x, y, h * t.r); x += h * t.r + gap; if (t.d.licenza) lic = 44; });
        y += h + gap + lic;
      });
      return y;
    }
    function miniature(y, m) {
      var x = m, h = poco() ? 52 : Math.max(64, W * .052), gap = 6;
      tavole.forEach(function (t) {
        if (t.id === scelto) return;
        var w = h * t.r; if (x + w > W - m) { x = m; y += h + gap; }
        metti(t, x, y, w); x += w + gap;
      });
      return y + h;
    }
    function disponi() {
      var stretto = poco(), m = stretto ? parseFloat(getComputedStyle(capo).paddingLeft) : 0, y = 0, gap = stretto ? 6 : W * .007, u = W / 100;
      if (!scelto && !stretto) {
        testi.forEach(function (t) { var p = PAROLE[t.id]; parola(t, p[0] * u, p[1] * u, p[2] * u, true); });
        var senza = tavole.filter(function (t) { return !PARETE[t.d.nome]; }), xs = m;
        tavole.forEach(function (t) {
          if (!PARETE[t.d.nome]) return;
          var p = PARETE[t.d.nome], w = Math.min(p[2] * u, t.d.w);
          y = Math.max(y, p[1] * u + metti(t, p[0] + p[2] >= 99.9 ? W - w : p[0] * u, p[1] * u, w));
        });
        senza.forEach(function (t) { metti(t, xs, y + gap, 12 * u * t.r); xs += 12 * u * t.r + gap; });
        return senza.length ? y + gap + 12 * u : y;
      }
      if (!scelto) {
        dati.gruppi.forEach(function (g) { y = gruppoStretto(g.id, y, m, gap) + 44; });
        return y - 44;
      }
      if (stretto) return miniature(gruppoStretto(scelto, 0, m, gap) + 30, m);
      var voci = tavole.filter(del(scelto)), guida = voci.shift();
      y = parola(testi.filter(del(scelto))[0], m, 0, W - 2 * m) + 20;
      var utile = W - 2 * m, alta = Math.max(540, innerHeight - barra.offsetHeight - y - W * .104 - 70);
      var gw = Math.min(alta * guida.r, utile * .6, guida.d.w), gh = gw / guida.r;
      var q = righe(voci, utile - gw - gap, gap, function (a) {
        var s = somma(a), z = Math.min(1, (gh - gap * (a.length - 1)) / s);
        return -s * z * z * Math.pow(Math.min.apply(null, a) / Math.max.apply(null, a), .3);
      });
      var k = Math.min(1, (gh - gap * (q.alte.length - 1)) / somma(q.alte)), yy = y, lic = 0;
      metti(guida, m, y, gw);
      q.rr.forEach(function (r, i) {
        var x = m + gw + gap, h = q.alte[i] * k;
        r.forEach(function (t) { metti(t, x, yy, h * t.r); x += h * t.r + gap; if (t.d.licenza) lic = 22; });
        yy += h + gap + (i < q.rr.length - 1 ? lic : 0);
      });
      return miniature(Math.max(y + gh, yy + lic) + 28, m);
    }
    function applica(anima) {
      spegni();
      var prima = bacheca.getBoundingClientRect().top, tutte = testi.concat(tavole);
      W = bacheca.clientWidth;
      testi.forEach(function (t) { t.e.hidden = !!scelto && t.id !== scelto; });
      bacheca.classList.toggle("mb-uno", !!scelto);
      bacheca.style.height = disponi() + "px";
      tasti.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.gruppo === scelto)); });
      tutte.forEach(function (t) {
        var s = t.e.style; t.v = { x: t.x, y: t.y, w: t.w }; t.x = t.nx; t.y = t.ny; t.w = t.nw;
        s.left = t.x + "px"; s.top = t.y + "px"; s.width = t.w + "px"; s.transformOrigin = "0 0";
        if (t.d) { s.height = t.w / t.r + "px"; t.e.classList.toggle("mb-resto", !!scelto && t.id !== scelto); }
      });
      if (anima === undefined) return;
      var da = anima ? testi.filter(del(anima))[0].y - 24 : 0;
      scrollBy({ top: bacheca.getBoundingClientRect().top - barra.offsetHeight + da, behavior: "instant" });
      if (ferma.matches) return;
      var salto = prima - bacheca.getBoundingClientRect().top;
      tutte.forEach(function (t) {
        if (t.e.hidden) return;
        t.e.animate([{ transform: "translate(" + (t.v.x - t.x) + "px," + (t.v.y - t.y + salto) + "px) scale(" + (t.d ? t.v.w / t.w : 1) + ")" }, { transform: "none" }], { duration: 750, easing: MOLLA });
      });
    }
    function scegli(id) { if (id === scelto) return; var era = scelto; scelto = id; applica(id ? "" : era); }
    function evidenzia(id, tipo) {
      bacheca.classList.toggle("mb-fuoco", !!(id || tipo));
      testi.concat(tavole).forEach(function (t) {
        t.e.classList.toggle("mb-sorella", !!id && t.id === id);
        t.e.classList.toggle("mb-scelta", !!tipo && !!t.d && t.d.tipo === tipo);
      });
    }
    function accendi(t) {
      if (attiva === t) return;
      spegni(); attiva = t; evidenzia(t.id, "");
      var m = poco() ? 12 : 0, voluta = tocco || poco() ? W : t.w + Math.max(56, t.w * .1);
      var g = ferma.matches ? t.w : Math.max(t.w, Math.min(t.d.w, voluta, W - 2 * m));
      t.s = g / t.w; t.sx = t.x; t.giu = scelto === t.id && t.y <= tavole.filter(del(scelto))[0].y ? 1 : .5;
      if (g - t.w > 1) {
        t.sx = Math.min(Math.max(t.x - (g - t.w) / 2, m), W - m - g);
        t.e.style.transformOrigin = (t.x - t.sx) / (g - t.w) * 100 + "% " + (1 - t.giu) * 100 + "%";
      }
      t.e.style.setProperty("--cresci", t.s); t.e.classList.add("mb-attiva"); didascalia();
    }
    function didascalia() {
      if (!attiva || aperta >= 0) return;
      var t = attiva, h = t.w / t.r, cima = bacheca.getBoundingClientRect().top + t.y, fondo = h + (t.s - 1) * h * t.giu;
      if (cima + fondo < 60 || cima > innerHeight - 40) { spegni(); return; }
      var s = t.did.style, larga = Math.max(t.w * t.s, Math.min(260, W - 24));
      s.width = larga + "px"; s.left = Math.min(t.sx, W - larga) - t.x + "px";
      s.top = Math.min(fondo, innerHeight - cima - t.did.offsetHeight) + "px";
    }
    function spegni() {
      if (attiva) { attiva.e.classList.remove("mb-attiva"); attiva.did.removeAttribute("style"); attiva = null; }
      evidenzia("", "");
    }
    function trova(e) { var f = e.target.closest && e.target.closest("figure"); return f && tavole.filter(function (t) { return t.e === f; })[0]; }
    function dopo(ms, cosa) { clearTimeout(attesa); attesa = setTimeout(cosa, ms); }
    addEventListener("pointerdown", function (e) {
      tocco = e.pointerType === "touch"; var t = trova(e); eraAttiva = !!t && t === attiva;
      if (tocco && !t && attiva && aperta < 0) spegni();
    }, true);
    bacheca.addEventListener("pointerover", function (e) {
      if (e.pointerType === "touch") return;
      var t = trova(e); if (t) dopo(70, function () { accendi(t); }); else dopo(160, spegni);
    });
    bacheca.addEventListener("pointerleave", function (e) { if (e.pointerType !== "touch") dopo(120, spegni); });
    bacheca.addEventListener("focusin", function (e) { var t = trova(e); if (t && e.target.matches(":focus-visible")) accendi(t); });
    bacheca.addEventListener("focusout", function (e) { if (!tocco && aperta < 0 && !bacheca.contains(e.relatedTarget)) spegni(); });
    addEventListener("scroll", didascalia, { passive: true });
    sez.addEventListener("click", function (e) {
      var g = e.target.closest("[data-gruppo]"), t = trova(e);
      if (g) { clearTimeout(attesa); scegli(g.dataset.gruppo); return; }
      if (!t) return;
      clearTimeout(attesa);
      if (tocco && e.detail && !eraAttiva) accendi(t); else apri(tavole.indexOf(t));
    });
    tasti.concat(chiavi).forEach(function (b) {
      var id = b.dataset.gruppo || "", tipo = b.dataset.tipo || "";
      if (!id && !tipo) return;
      function su(e) { if (e.pointerType !== "touch" && !(id && scelto)) { clearTimeout(attesa); spegni(); evidenzia(id, tipo); } }
      function giu() { if (!attiva) evidenzia("", ""); }
      b.addEventListener("pointerenter", su); b.addEventListener("pointerleave", giu);
      if (tipo) { b.addEventListener("focus", su); b.addEventListener("blur", giu); }
    });
    function misura(d) {
      var tel = innerWidth < 760, w = Math.min(d.w, innerWidth - (tel ? 0 : 176), (innerHeight - (tel ? 200 : 130)) * d.w / d.h);
      grande.style.width = w + "px"; grande.style.height = w * d.h / d.w + "px";
    }
    function mostra(i) {
      aperta = (i + tavole.length) % tavole.length; var d = tavole[aperta].d;
      grande.src = d.file; grande.alt = d.titolo[lingua()]; misura(d);
      testoDida.textContent = crediti(d); luce.classList.toggle("mb-nostra", d.tipo === "studio");
      fonte.hidden = !d.url; if (d.url) { fonte.href = d.url; fonte.textContent = new URL(d.url).hostname.replace("www.", ""); }
      conto.textContent = aperta + 1 + "/" + tavole.length;
      [1, -1].forEach(function (k) { new Image().src = tavole[(aperta + k + tavole.length) % tavole.length].d.file; });
    }
    function volo(verso) {
      var a = tavole[aperta].e.getBoundingClientRect(), b = grande.getBoundingClientRect();
      if (ferma.matches || a.bottom < 0 || a.top > innerHeight) return null;
      var k = [{ transform: "translate(" + (a.left - b.left) + "px," + (a.top - b.top) + "px) scale(" + a.width / b.width + ")" }, { transform: "none" }];
      return grande.animate(verso > 0 ? k : k.reverse(), { duration: verso > 0 ? 450 : 280, easing: MOLLA, fill: "both" });
    }
    var inVolo = null;
    function apri(i) { luce.showModal(); luce.focus(); mostra(i); inVolo = volo(1); }
    function chiudi() {
      if (aperta < 0 || luce.classList.contains("mb-esce")) return;
      luce.classList.add("mb-esce"); inVolo = volo(-1);
      if (inVolo) inVolo.onfinish = function () { luce.close(); }; else luce.close();
    }
    luce.addEventListener("close", function () {
      var t = tavole[aperta]; aperta = -1; if (inVolo) inVolo.cancel();
      luce.classList.remove("mb-esce"); spegni();
      var r = t.e.getBoundingClientRect();
      if (r.bottom < 90 || r.top > innerHeight - 60) t.e.scrollIntoView({ block: "center", behavior: "instant" });
      t.a.focus({ preventScroll: true });
    });
    luce.addEventListener("cancel", function (e) { e.preventDefault(); chiudi(); });
    luce.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault(); mostra(aperta + (e.key === "ArrowRight" ? 1 : -1));
    });
    bPrima.onclick = function () { mostra(aperta - 1); }; bDopo.onclick = function () { mostra(aperta + 1); }; bChiudi.onclick = chiudi;
    luce.addEventListener("click", function (e) { if (e.target === luce || e.target === scena) chiudi(); });
    var x0 = null;
    scena.addEventListener("touchstart", function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    scena.addEventListener("touchend", function (e) {
      if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(d) > 40) mostra(aperta + (d < 0 ? 1 : -1));
    });
    addEventListener("resize", function () { if (aperta >= 0) misura(tavole[aperta].d); });
    h2.dataset.righe = "1 2"; scrivi(); applica();
    document.addEventListener("titoli", function () { if (window.TITOLI) window.TITOLI.componi(h2); applica(); });
    new MutationObserver(function () { scrivi(); applica(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    new ResizeObserver(function () { if (bacheca.clientWidth !== W) applica(); }).observe(bacheca);
    if (document.fonts) document.fonts.ready.then(function () { applica(); });
  });
})();
