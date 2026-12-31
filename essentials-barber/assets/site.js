/* Essentials Barber Boutique – Entwurf ORDÉ: Handy-Menü, Formular-Attrappe. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var knopf = document.querySelector(".menue-knopf");
  var nav = document.querySelector(".navigation");
  if (knopf && nav) {
    var schliessen = function (fokus) {
      knopf.setAttribute("aria-expanded", "false");
      nav.classList.remove("offen");
      if (fokus) knopf.focus();
    };
    knopf.addEventListener("click", function () {
      var offen = knopf.getAttribute("aria-expanded") === "true";
      knopf.setAttribute("aria-expanded", String(!offen));
      nav.classList.toggle("offen", !offen);
      if (!offen) { var a = nav.querySelector("a"); if (a) a.focus(); }
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && knopf.getAttribute("aria-expanded") === "true") schliessen(true);
    });
  }

  document.querySelectorAll("form[data-demo]").forEach(function (f) {
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var h = f.querySelector(".formular-hinweis");
      if (h) h.textContent = "Thanks! In this preview nothing is sent. In the finished site your application goes straight to the shop.";
    });
  });
})();
