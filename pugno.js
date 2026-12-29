(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var FILE = {
    fondale: "media/pugno/fondale.jpg", china: "media/pugno/fondale-china.jpg", pugno: "media/pugno/pugno.webp",
    unghia: "media/pugno/artiglio.webp", finale: "media/pugno/finale.jpg", unghie: "media/pugno/finale-unghie.webp", muso: "media/pugno/muso-china.jpg",
    copertina: "media/pugno/apertura-china.jpg"
  };
  var T = { parte: .55, arriva: 2.0, lento: 2.6, schicchera: .26, volo: .34, china: .95, scoppio: .62, cade: .68, posa: .52 };
  var BRACCIO = [.7015, .372], PETTO = [.7545, .316], MANO = [.4513, .190], RIQ = [1070 / 2720, 175 / 1536, 255 / 2720, 225 / 1536];
  var A = 2720 / 1536, FOTO = { w: 846, h: 562, col: 6, n: 24 }, GIALLO = "#f0ae12", CHINA = "#121213", CARTA = "#eeece5";
  function el(tag, classe, dentro) { var e = document.createElement(tag); if (classe) e.className = classe; if (dentro) dentro.appendChild(e); return e; }
  function im(src, classe, dentro) { var e = el("img", classe, dentro); e.alt = ""; e.decoding = "async"; e.src = src; return e; }
  function lim(x, a, b) { return x < a ? a : x > b ? b : x; }
  function mix(a, b, t) { return a + (b - a) * t; }
  function caso(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  document.addEventListener("DOMContentLoaded", function () {
    copertina();
    var dopo = document.getElementById("concept"); if (!dopo) return;
    var sez = document.createElement("section"); sez.className = "pugno"; sez.id = "pugno"; dopo.parentNode.insertBefore(sez, dopo);
    var fondale = im(FILE.fondale, "fondale", sez), china = im(FILE.china, "fondale china", sez);
    var tela = el("canvas", "", sez), c = tela.getContext("2d");
    el("div", "gelo", sez); el("div", "ombra", sez); var striscia = el("div", "striscia", sez);
    var presa = el("div", "presa", sez);
    var duro = el("button", "duro", presa); duro.type = "button"; im(window.IMMAGINI.telecomando.file, "", duro); el("span", "tasto", duro);
    var sin = el("div", "unghia sinistra", presa), des = el("div", "unghia destra", presa); im(FILE.unghia, "", sin); im(FILE.unghia, "", des);
    var fin = el("div", "finale", sez), piano = im(FILE.finale, "piano", fin), cadente = im(window.IMMAGINI.telecomando.file, "cadente", fin), unghie = im(FILE.unghie, "unghie", fin);
    var frase = el("p", "detto", sez); frase.setAttribute("aria-live", "polite");
    var ancora = el("button", "ancora", sez); ancora.type = "button"; ancora.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 6.2M20 4v7h-7"/></svg>';
    var foglio = new Image(); foglio.src = FILE.pugno; var muso = new Image(); muso.src = FILE.muso;
    var W = 1, H = 1, K = 1, stretto = false, stato = "", t = 0, vis = false, gira = 0, ultimo = 0, detta = -1, passato = false;
    var rw = 1, rh = 1, px = 0, py = 0, mx = 0, my = 0, mouse = false, zPugno = 14, pezzi = [], fumo = [], nuvole = [], partenza = null;
    function lingua() { return document.documentElement.lang === "en" ? "en" : "it"; }
    function parole() { return window.TESTI[lingua()].gioco; }
    function di(i) {
      if (detta === i) return; detta = i; frase.textContent = i < 0 ? "" : parole().frasi[i];
      frase.classList.remove("entra"); void frase.offsetWidth; frase.classList.add("entra");
    }
    function vai(s) {
      if (stato) sez.classList.remove(stato);
      stato = s; t = 0; sez.classList.add(s);
      duro.setAttribute("aria-label", s === "fermo" ? parole().lancia : parole().ferma);
      duro.disabled = !(s === "arriva" || s === "fermo");
    }
    function misura() {
      W = sez.clientWidth; H = sez.clientHeight; stretto = W <= 760 || W / H < .9;
      K = Math.min(window.devicePixelRatio || 1, 2, 2200 / W); tela.width = Math.round(W * K); tela.height = Math.round(H * K);
      rw = stretto ? Math.min(W * .40, H * .20) : Math.min(H * .27, W * .17); rh = rw * 1353 / 636;
      presa.style.width = rw + "px"; presa.style.height = rh + "px";
      disegna(0);
    }
    function inq(p, s, z) {
      var w = Math.max(W, H * A) * z, h = w / A;
      return { w: w, h: h, x: lim(s[0] * W - p[0] * w, W - w, 0), y: lim(s[1] * H - p[1] * h, H - h, 0) };
    }
    function punto(q, p) { return [q.x + p[0] * q.w, q.y + p[1] * q.h]; }
    function posa(e, q, dx, dy) { e.style.width = q.w + "px"; e.style.height = q.h + "px"; e.style.transform = "translate3d(" + (q.x + (dx || 0)) + "px," + (q.y + (dy || 0)) + "px,0)"; }
    function inizio() {
      var r = caso(77); pezzi = []; fumo = []; nuvole = []; zPugno = 14; px = py = 0; passato = false; partenza = null; detta = -1;
      for (var i = 0; i < 34; i++) pezzi.push({ x: (r() - .5) * 5, y: (r() - .62) * 3.2, z: 1 + r() * 9, a: r() * 6, g: (r() - .5) * 7, s: .010 + r() * .026, l: r(), c: r() < .28 ? "#f4f1e8" : r() < .5 ? "#6d655c" : "#a3988a" });
      vai("arriva"); di(0);
    }
    var viste = [], sbuffo = el("canvas"); sbuffo.width = sbuffo.height = 256;
    (function () {
      var g = sbuffo.getContext("2d"), r = g.createRadialGradient(90, 84, 12, 128, 128, 128);
      r.addColorStop(0, "rgba(250,246,238,1)"); r.addColorStop(.6, "rgba(226,216,202,.75)"); r.addColorStop(1, "rgba(205,194,180,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256);
    })();
    function taglia() {
      for (var i = 0; i < FOTO.n; i++) { var v = el("canvas"); v.width = FOTO.w; v.height = FOTO.h; v.getContext("2d").drawImage(foglio, -(i % FOTO.col) * FOTO.w, -Math.floor(i / FOTO.col) * FOTO.h); viste.push(v); }
      foglio.src = "data:,";
    }
    function pugnoOra(base) {
      var o = punto(base, BRACCIO), d = stretto ? [W * .40, H * .47] : [W * .37, H * .43];
      var g = 1 / zPugno, largo = (stretto ? Math.min(W * 1.12, H * .62) : Math.min(W * .62, H * 1.08)) * g;
      return { x: mix(o[0], d[0], Math.pow(g, .8)), y: mix(o[1], d[1], Math.pow(g, .8)), l: largo, g: g };
    }
    function disegnaPugno(p, giro, vista) {
      if (!viste.length) return;
      var f = lim(vista, 0, 1) * (FOTO.n - 1), i = Math.floor(f), k = f - i, h = p.l * FOTO.h / FOTO.w;
      c.save(); c.translate(p.x, p.y); c.rotate(giro);
      [[i, 1], [Math.min(i + 1, FOTO.n - 1), k]].forEach(function (v) {
        if (v[1] < .03) return; c.globalAlpha = v[1];
        c.drawImage(viste[v[0]], -p.l / 2, -h / 2, p.l, h);
      });
      c.restore(); c.globalAlpha = 1;
    }
    function raggi(x, y, n, dentro, colore, seme, spesso) {
      var r = caso(seme), R = Math.hypot(W, H); c.fillStyle = colore; c.beginPath();
      for (var i = 0; i < n; i++) {
        var a = (i + r()) / n * Math.PI * 2, d = dentro * (1 + r() * .9), s = spesso * (.3 + r()) / n;
        c.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d * .8); c.lineTo(x + Math.cos(a - s) * R, y + Math.sin(a - s) * R); c.lineTo(x + Math.cos(a + s) * R, y + Math.sin(a + s) * R);
      }
      c.fill();
    }
    function stella(x, y, r1, r2, punte, seme) {
      var r = caso(seme); c.beginPath();
      for (var i = 0; i < punte * 2; i++) { var a = i / punte * Math.PI, d = i % 2 ? r1 : r2 * (.72 + r() * .5); c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); }
      c.closePath();
    }
    function passo(dt) {
      t += dt;
      if (stato === "arriva") {
        var u = (t - T.parte) / T.arriva;
        zPugno = u <= 0 ? 14 : u < 1 ? mix(14, 1.32, Math.pow(u, .82)) : 1 + .32 * Math.exp(-(t - T.parte - T.arriva) / T.lento);
        var ritmo = u < 0 ? .5 : u < 1 ? 1 : Math.max(.12, Math.exp(-(t - T.parte - T.arriva) * 1.1));
        pezzi.forEach(function (p) { p.z -= dt * 5.2 * ritmo; p.a += p.g * dt * ritmo; if (p.z < .5) { p.z += 9; } });
        if (u > 0) { var q = pugnoOra(base(0)); if (!fumo.length || q.l - fumo[fumo.length - 1].l > q.l * .10) fumo.push({ x: q.x, y: q.y, l: q.l, a: t * 7, e: t }); }
        if (u > 1.05) di(1);
      } else if (stato === "fermo") {
        var forza = lim((t - .7) / 1.2, 0, 1), vx = mouse ? mx : Math.sin((t - .7) * .75), vy = mouse ? my : 0;
        px += (vx * forza - px) * Math.min(1, dt * 5); py += (vy * forza - py) * Math.min(1, dt * 5);
        if (t > .55) di(2);
      } else if (stato === "schiocca" && t >= T.schicchera + T.volo) { vai("colpo"); }
      else if (stato === "colpo" && t >= T.china) { semina(); vai("scoppio"); }
      else if (stato === "scoppio" && t >= T.scoppio) { vai("cade"); }
      else if (stato === "cade") {
        if (t >= T.cade) di(3);
        if (t >= T.cade + .5) { vai("fine"); }
      }
    }
    function semina() {
      var r = caso(9), q = inqColpo(1), p = punto(q, PETTO), R = Math.hypot(W, H); nuvole = [];
      for (var i = 0; i < 96; i++) { var a = i * 2.39996, d = Math.sqrt(i / 96); nuvole.push({ x: p[0] + Math.cos(a) * d * R * .72, y: p[1] + Math.sin(a) * d * R * .72, r: R * (.085 + r() * r() * .085), e: d * .30 + r() * .05, d: d, g: i % 13 === 5 }); }
      nuvole.reverse();
    }
    function base(z) { return stretto ? inq([.70, .5], [.52, .5], 1.05 + z) : inq([.5, .52], [.5, .5], 1.06 + z); }
    function inqColpo(k) { return stretto ? inq(PETTO, [.52, .40], 1.16 + .05 * k) : inq(PETTO, [.56, .40], 1.72 + .08 * k); }
    function inqFine() { return stretto ? inq([.508, .4], [.5, .42], 1.02) : inq([.44, .33], [.5, .44], W / H > 1.9 ? 1.25 : 1.42); }
    function disegna() {
      c.setTransform(K, 0, 0, K, 0, 0); c.clearRect(0, 0, W, H);
      var tutto = Math.min(W, H);
      if (stato === "arriva" || stato === "fermo" || stato === "schiocca") {
        var correndo = stato === "arriva", u = (t - T.parte) / T.arriva, forza = correndo ? lim(1 / zPugno, 0, 1) * (u > 1 ? Math.exp(-(u - 1) * 1.6) : 1) : 0;
        var tr = forza * tutto * .012, sx = Math.sin(t * 61) * tr, sy = Math.sin(t * 47 + 1) * tr;
        var q = base(0); posa(fondale, q, sx - px * W * .012, sy - py * H * .008);
        fondale.style.visibility = "visible"; china.style.opacity = 0;
        var o = punto(q, BRACCIO), p = pugnoOra(q);
        if (correndo && u > 0) raggi(o[0], o[1], 46, tutto * (.30 + .1 * Math.random()), "rgba(255,255,255," + (.42 * forza + .06).toFixed(3) + ")", 1 + Math.floor(t * 24), 1.3);
        fumo.forEach(function (f, i) {
          var et = (correndo ? t : f.ora || t) - f.e; if (correndo) f.ora = t; else et = (f.ora || f.e) - f.e;
          var rr = f.l * (.20 + Math.min(et, 1.2) * .16), al = .8 * Math.exp(-et * .35), dx = -px * 26 / 5;
          var X = f.x + f.l * .20 + dx + Math.sin(i * 2.1) * rr * .3, Y = f.y + Math.cos(i * 1.7) * rr * .3;
          c.globalAlpha = al; c.drawImage(sbuffo, X - rr, Y - rr, rr * 2, rr * 2);
        }); c.globalAlpha = 1;
        if (correndo && t > T.parte - .12 && u < .16) { var v = lim((t - T.parte + .12) / .3, 0, 1); c.globalAlpha = 1 - v * v; c.fillStyle = "#fff6d8"; stella(o[0], o[1], tutto * .03 * (1 + v), tutto * .13 * (.5 + v), 9, 5); c.fill(); c.globalAlpha = 1; }
        function scaglie(vicine) {
          pezzi.forEach(function (z) {
            if ((z.z < 2.2) !== vicine) return; var X = o[0] + z.x / z.z * H * .9 - px * 70 / z.z, Y = o[1] + z.y / z.z * H * .9 - py * 40 / z.z, s = z.s / z.z * H * 1.5;
            if (X < -80 || X > W + 80 || Y < -80 || Y > H + 80) return;
            var k = Math.abs(Math.cos(z.a)) * .75 + .25; c.save(); c.translate(X, Y); c.rotate(z.a * .6); c.scale(1, k); c.globalAlpha = lim((10 - z.z) / 3, 0, 1); c.fillStyle = z.c;
            c.beginPath(); c.moveTo(-s, -s * .7); c.lineTo(s * (.6 + z.l * .5), -s * .8); c.lineTo(s, s * .6 * z.l + s * .3); c.lineTo(-s * .5, s * .8); c.closePath(); c.fill();
            c.fillStyle = "rgba(0,0,0,.2)"; c.beginPath(); c.moveTo(s, s * .6 * z.l + s * .3); c.lineTo(-s * .5, s * .8); c.lineTo(-s, -s * .7); c.closePath(); c.fill(); c.restore();
          });
          c.globalAlpha = 1;
        }
        scaglie(false);
        if (u > -.02 || !correndo) {
          var rit = forza * tutto * .006;
          disegnaPugno({ x: p.x + px * W * .016 * p.g + Math.sin(t * 73) * rit, y: p.y + py * H * .02 * p.g + Math.cos(t * 59) * rit, l: p.l }, mix(-.34, -.05, Math.min(1, p.g)), .5 - px * .5);
        }
        scaglie(true);
        mano();
      } else if (stato === "colpo" || stato === "scoppio") {
        var k = stato === "colpo" ? t / T.china : 1, qc = inqColpo(k), pp = punto(qc, PETTO), passetto = Math.floor(t * 12);
        var neg = stato === "colpo" && t > .10 && t < .20;
        posa(china, qc); china.style.opacity = 1; fondale.style.visibility = "hidden"; china.style.filter = neg ? "invert(1)" : "none";
        presa.style.visibility = striscia.style.visibility = "hidden";
        var g = stretto ? H * .10 : H * .148;
        var cresce = stato === "colpo" ? mix(.55, 1, 1 - Math.pow(1 - lim(t / .16, 0, 1), 3)) : 1 + t * 2.4;
        raggi(pp[0], pp[1], 64, g * 2.5, neg ? CARTA : CHINA, 31 + passetto, 1.7);
        c.lineJoin = "round"; c.lineWidth = Math.max(4, g * .055); c.strokeStyle = neg ? CARTA : CHINA;
        stella(pp[0], pp[1], g * .98 * cresce, g * 1.55 * cresce, 15, 7 + (t < .3 ? passetto : 3)); c.fillStyle = GIALLO; c.fill(); c.stroke();
        c.fillStyle = CHINA; c.beginPath(); c.ellipse(pp[0], pp[1], g * .62, g * .70, 0, 0, 7); c.fill();
        c.save(); c.beginPath(); c.ellipse(pp[0] + g * .08, pp[1] - g * .02, g * .47, g * .57, 0, 0, 7); c.fillStyle = CARTA; c.fill(); c.clip();
        if (muso.complete && muso.naturalWidth) c.drawImage(muso, pp[0] - g * .50, pp[1] - g * .60, g * 1.2, g * 1.2);
        c.restore();
        if (stato === "scoppio") nubi(function (n) { return 1 - Math.pow(1 - lim((t - n.e) / .22, 0, 1), 3); });
      } else if (stato === "cade" || stato === "fine") {
        china.style.opacity = 0; fondale.style.visibility = presa.style.visibility = "hidden";
        var qf = inqFine(), s2 = stato === "cade" ? t : 9, giu = lim((s2 - (T.cade - T.posa)) / T.posa, 0, 1), botta = s2 > T.cade ? Math.exp(-(s2 - T.cade) * 9) * Math.cos((s2 - T.cade) * 34) : 0;
        var scossa = botta * H * .012;
        posa(piano, qf, 0, scossa);
        var m = punto(qf, MANO), alto = qf.h * .138, largo = alto * 636 / 1353;
        cadente.style.width = largo + "px"; cadente.style.height = alto + "px";
        var y = mix(-alto * 1.6, m[1], giu * giu), gr2 = 22 - (1 - giu) * 620;
        cadente.style.transform = "translate3d(" + (m[0] - largo / 2 + (1 - giu) * largo * .7) + "px," + (y - alto / 2 + scossa * 1.8) + "px,0) rotate(" + gr2 + "deg) scale(" + (1 + (1 - giu) * .35) + ")";
        var uo = punto(qf, [RIQ[0], RIQ[1]]); unghie.style.width = RIQ[2] * qf.w + "px"; unghie.style.height = RIQ[3] * qf.h + "px"; unghie.style.transform = "translate3d(" + uo[0] + "px," + (uo[1] + scossa) + "px,0)";
        if (stato === "cade") {
          if (t < .6) nubi(function (n) { return 1 - Math.pow(lim((t - n.d * .16) / .34, 0, 1), 2); });
          var b = s2 - T.cade;
          if (b > 0 && b < .28) { c.lineCap = "round"; [[CHINA, 9], [GIALLO, 5]].forEach(function (z) { c.strokeStyle = z[0]; c.lineWidth = z[1] * (stretto ? .7 : 1); for (var j = 0; j < 7; j++) { var a = -2.75 + j * .39, r0 = alto * (.62 + b * .8), r1 = alto * (.86 + b * 1.1); c.beginPath(); c.moveTo(m[0] + Math.cos(a) * r0, m[1] + Math.sin(a) * r0); c.lineTo(m[0] + Math.cos(a) * r1, m[1] + Math.sin(a) * r1); c.stroke(); } }); }
        }
      }
    }
    function nubi(quanto) {
      c.lineWidth = Math.max(3, H * .006);
      nuvole.forEach(function (n) {
        var r = n.r * quanto(n); if (r < 2) return;
        c.beginPath(); c.arc(n.x, n.y, r, 0, 7); c.fillStyle = n.g ? GIALLO : CARTA; c.fill(); c.strokeStyle = CHINA; c.stroke();
        c.beginPath(); c.arc(n.x, n.y, r * .84, .35, 1.9); c.arc(n.x - r * .16, n.y - r * .16, r * .84, 1.75, .5, true); c.closePath(); c.fillStyle = n.g ? "#c98a06" : "#a9a8a3"; c.fill();
      });
    }
    function mano() {
      var su = stato === "arriva" ? 1 - Math.pow(1 - lim((t - .25) / .7, 0, 1), 3) : 1;
      var x = (stretto ? W * .55 : W * .625) - rw / 2, y = H - rh * (stretto ? .86 : .80) + (1 - su) * rh * 1.15 + Math.sin(t * 2.1) * (stato === "arriva" ? rh * .008 : 0);
      var giro = 0, sn = 0, de = 0, dx = 0, dy = 0, volo = null;
      if (stato === "fermo") { var k = lim((t - .45) / .35, 0, 1); k = k * k * (3 - 2 * k); giro = 9 * k; de = 13 * k + (k === 1 ? Math.sin(t * 9) * 1.6 : 0); dx = rw * .16 * k; dy = rh * .05 * k; x += px * rw * .10; }
      if (stato === "schiocca") {
        var q = lim(t / T.schicchera, 0, 1), car = Math.min(1, q / .62), scat = lim((q - .62) / .38, 0, 1);
        giro = 9; de = 13 + 9 * car - 50 * scat; dx = rw * (.16 + .10 * car - .52 * scat); dy = rh * (.05 + .05 * car - .16 * scat);
        volo = lim((t - T.schicchera * .9) / T.volo, 0, 1);
      }
      presa.style.visibility = "visible"; presa.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      sin.style.transform = "rotate(" + sn + "deg)" + (volo ? " translate(" + -rw * .1 * volo + "px," + rh * .25 * volo + "px)" : ""); des.style.transform = "translate(" + dx + "px," + dy + "px) rotate(" + de + "deg)";
      if (volo > 0) {
        var a = [x + rw / 2, y + rh / 2], z = punto(base(0), PETTO), zz = 1 + 13 * volo, g = (1 / zz - 1 / 14) / (1 - 1 / 14), X = mix(z[0], a[0], g), Y = mix(z[1], a[1], g) - Math.sin(volo * Math.PI) * H * .05;
        duro.style.transform = "translate3d(" + (X - a[0]) + "px," + (Y - a[1]) + "px,0) rotate(" + (9 + volo * 380) + "deg) scale(" + (1 / zz) + ")";
        var ang = Math.atan2(z[1] - a[1], z[0] - a[0]), n = [-Math.sin(ang), Math.cos(ang)], l0 = rw * .42, l1 = rw * .30 / zz;
        var m = [mix(a[0], X, .42), mix(a[1], Y, .42)], lm = mix(l0, l1, .75);
        striscia.style.clipPath = "polygon(" + [a, [m[0] + n[0] * lm, m[1] + n[1] * lm], [X + n[0] * l1, Y + n[1] * l1], [X - n[0] * l1, Y - n[1] * l1], [m[0] - n[0] * lm, m[1] - n[1] * lm]].map(function (v) { return v[0].toFixed(1) + "px " + v[1].toFixed(1) + "px"; }).join(",") + ")";
        striscia.style.visibility = "visible";
      } else { striscia.style.visibility = "hidden"; duro.style.transform = "rotate(" + giro + "deg)"; }
    }
    sez.addEventListener("click", function (e) {
      if (e.target.closest(".ancora")) return;
      if (stato === "arriva" && t > 1) { mx = my = 0; di(-1); vai("fermo"); }
      else if (stato === "fermo" && t > .3) { di(-1); vai("schiocca"); }
      sveglia();
    });
    ancora.addEventListener("click", function () { inizio(); sveglia(); });
    sez.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      mouse = true; var r = sez.getBoundingClientRect(); mx = (e.clientX - r.left) / W * 2 - 1; my = (e.clientY - r.top) / H * 2 - 1;
    });
    document.addEventListener("scritta", function () { ancora.setAttribute("aria-label", parole().ancora); var d = detta; detta = -1; if (d >= 0) di(d); if (stato) duro.setAttribute("aria-label", stato === "fermo" ? parole().lancia : parole().ferma); });
    document.addEventListener("click", function (e) { if (e.target.closest("[data-ferma]")) { if (stato === "fine") inizio(); sez.scrollIntoView({ behavior: "smooth", block: "start" }); } });
    function giro(ora) {
      gira = 0; if (!vis || window.PUGNO.aMano) return;
      var dt = Math.min(.05, (ora - ultimo) / 1000 || 0); ultimo = ora; passo(dt); disegna();
      if (stato !== "fine") sveglia();
    }
    function sveglia() { if (!gira && vis && !window.PUGNO.aMano) { gira = requestAnimationFrame(giro); } }
    var pronte = [fondale, china, foglio, piano].map(function (i) { return i.decode ? i.decode().catch(function () {}) : Promise.resolve(); });
    window.PUGNO = {
      aMano: false, stato: function () { return stato + " " + t.toFixed(2); },
      avanti: function (n) { this.aMano = true; for (var i = 0; i < Math.round(n * 60); i++) passo(1 / 60); disegna(); return this.stato(); },
      daCapo: function () { inizio(); disegna(); }
    };
    inizio(); misura();
    new ResizeObserver(misura).observe(sez);
    Promise.all(pronte).then(function () {
      taglia(); disegna();
      new IntersectionObserver(function (v) {
        var q = v[v.length - 1].intersectionRatio;
        if (q >= .55 && !vis) { vis = true; ultimo = performance.now(); sveglia(); }
        else if (q < .2 && vis) { vis = false; if (stato !== "fine" && stato !== "fermo") { inizio(); disegna(); } }
      }, { threshold: [0, .2, .55, .8] }).observe(sez);
    });
  });
  function copertina() {
    var tela = document.querySelector(".apertura .tela"), scia = tela && tela.querySelector(".scia"), azioni = document.querySelector(".azioni"); if (!tela) return;
    var d = im(FILE.copertina, "china-copertina"); tela.insertBefore(d, scia);
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("class", "colpetto"); s.setAttribute("viewBox", "0 0 2720 1536"); s.setAttribute("aria-hidden", "true");
    var r = caso(5), via = ""; for (var i = 0; i < 54; i++) { var a = (i + r()) / 54 * 6.283, q = .004 + r() * .012, n = 520 + r() * 420; via += "M" + [1425 + Math.cos(a) * n, 535 + Math.sin(a) * n * .8].map(Math.round) + "L" + [1425 + Math.cos(a - q) * 2600, 535 + Math.sin(a - q) * 2600].map(Math.round) + "L" + [1425 + Math.cos(a + q) * 2600, 535 + Math.sin(a + q) * 2600].map(Math.round) + "Z"; }
    s.innerHTML = '<path fill="' + CHINA + '" d="' + via + '"/>'; tela.insertBefore(s, scia);
    if (azioni) { var b = document.createElement("button"); b.type = "button"; b.className = "ferma"; b.setAttribute("data-ferma", ""); b.innerHTML = '<i aria-hidden="true"></i><span></span>'; azioni.insertBefore(b, azioni.children[1] || null);
      document.addEventListener("scritta", function () { b.lastChild.textContent = window.TESTI[document.documentElement.lang === "en" ? "en" : "it"].gioco.ferma; }); }
    Promise.all([].map.call(tela.querySelectorAll("img"), function (i) { return i.decode ? i.decode().catch(function () {}) : 0; })).then(function () { tela.classList.add("parte"); });
  }
})();
