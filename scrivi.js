(function () {
  var q = new URLSearchParams(location.search).get("lingua");
  var lingua = q === "en" ? "en" : "it";
  function cerca(o, via) { return via.split(".").reduce(function (x, k) { return x == null ? x : x[k]; }, o); }
  function scrivi() {
    var t = window.TESTI[lingua], v = window.VALORI;
    document.documentElement.lang = lingua;
    document.title = v.titolo[lingua].replace("|", " ") + " · " + t.etichetta;
    document.querySelectorAll("[data-t]").forEach(function (e) {
      e.textContent = String(cerca(t, e.dataset.t) || "").replace("{DURATA}", v.durata[lingua]);
    });
    document.querySelectorAll("[data-paragrafi]").forEach(function (e) {
      e.textContent = "";
      (cerca(t, e.dataset.paragrafi) || []).forEach(function (r) {
        var p = document.createElement("p"); p.textContent = r; e.appendChild(p);
      });
    });
    document.querySelectorAll("[data-credito]").forEach(function (e) { e.textContent = window.IMMAGINI[e.dataset.credito].credito[lingua]; });
    document.querySelectorAll("[data-studio]").forEach(function (e) { e.textContent = v.studio; e.hidden = !v.studio; });
    document.querySelectorAll("[data-titolo]").forEach(function (e) {
      e.textContent = "";
      v.titolo[lingua].split("|").forEach(function (r, i) {
        if (i) e.appendChild(document.createTextNode(" "));
        var s = document.createElement("span"); s.textContent = r; e.appendChild(s);
      });
    });
    document.querySelectorAll("img[data-img]").forEach(function (e) {
      var m = window.IMMAGINI[e.dataset.img]; if (e.getAttribute("src") !== m.file) e.src = m.file; e.alt = m[lingua];
    });
    document.querySelectorAll("video[data-video]").forEach(function (e) {
      var m = window.IMMAGINI[e.dataset.video];
      if (e.getAttribute("src") !== m.file) { e.poster = m.poster; e.src = m.file; }
    });
    document.querySelectorAll("[data-lingua]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lingua === lingua)); });
    document.dispatchEvent(new CustomEvent("scritta", { detail: lingua }));
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lingua]");
    if (b) {
      var fisso = b.closest("footer"), prima = fisso ? b.getBoundingClientRect().top : 0;
      lingua = b.dataset.lingua; scrivi();
      if (fisso) scrollBy({ top: b.getBoundingClientRect().top - prima, behavior: "instant" });
      return;
    }
    if (e.target.closest("[data-guarda]")) {
      var v = document.querySelector("video[data-video]");
      document.getElementById("sala").scrollIntoView({ behavior: "smooth", block: "center" });
      if (v.ended) v.currentTime = 0;
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    }
  });
  document.addEventListener("DOMContentLoaded", scrivi);
})();
