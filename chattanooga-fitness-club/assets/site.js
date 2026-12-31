/* Chattanooga Fitness Club – Entwurf ORDÉ: Handy-Menü, Tagesreiter im Kursplan, Formular-Attrappe. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var kopf = document.querySelector(".kopf");
  var knopf = document.querySelector(".menue-knopf");
  var nav = document.querySelector(".navigation");
  if (knopf && nav) {
    var schliessen = function (fokus) {
      knopf.setAttribute("aria-expanded", "false");
      nav.classList.remove("offen");
      if (fokus) knopf.focus();
    };
    knopf.addEventListener("click", function () {
      if (knopf.getAttribute("aria-expanded") === "true") { schliessen(false); return; }
      if (kopf) document.documentElement.style.setProperty("--kopfhoehe", kopf.getBoundingClientRect().bottom + "px");
      knopf.setAttribute("aria-expanded", "true");
      nav.classList.add("offen");
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && knopf.getAttribute("aria-expanded") === "true") schliessen(true);
    });
  }

  /* Kursplan: ein Tag sichtbar, heute vorgewählt (Sonntag: Montag). */
  document.querySelectorAll("[data-plan]").forEach(function (plan) {
    var reiter = Array.prototype.slice.call(plan.querySelectorAll("[role=tab]"));
    var tage = Array.prototype.slice.call(plan.querySelectorAll("[role=tabpanel]"));
    var zeige = function (i, fokus) {
      reiter.forEach(function (r, j) {
        r.setAttribute("aria-selected", j === i ? "true" : "false");
        r.tabIndex = j === i ? 0 : -1;
        tage[j].hidden = j !== i;
      });
      if (fokus) reiter[i].focus();
    };
    reiter.forEach(function (r, i) {
      r.addEventListener("click", function () { zeige(i, false); });
      r.addEventListener("keydown", function (ev) {
        var n = null;
        if (ev.key === "ArrowRight") n = (i + 1) % reiter.length;
        if (ev.key === "ArrowLeft") n = (i - 1 + reiter.length) % reiter.length;
        if (ev.key === "Home") n = 0;
        if (ev.key === "End") n = reiter.length - 1;
        if (n !== null) { ev.preventDefault(); zeige(n, true); }
      });
    });
    var heute = new Date().getDay(); /* 0 = Sonntag */
    zeige(heute === 0 ? 0 : heute - 1, false);
  });

  document.querySelectorAll("form[data-demo]").forEach(function (f) {
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var h = f.querySelector(".formular-hinweis");
      if (h) h.textContent = "Thanks! In this preview nothing is sent. In the finished site your request goes straight to the club.";
    });
  });
})();
