/* Cake Expressions – Entwurf von ORDÉ. Menü am Handy und Formular-Attrappe (schickt nichts ab). */
(function () {
  var knopf = document.querySelector('.menue-knopf');
  var navi = document.getElementById('navi');
  if (knopf && navi) {
    knopf.addEventListener('click', function () {
      var offen = navi.classList.toggle('offen');
      knopf.setAttribute('aria-expanded', offen ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && navi.classList.contains('offen')) {
        navi.classList.remove('offen'); knopf.setAttribute('aria-expanded', 'false'); knopf.focus();
      }
    });
  }
  document.querySelectorAll('form[data-demo]').forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var antwort = form.querySelector('.formular-antwort');
      if (antwort) { antwort.hidden = false; antwort.focus(); }
    });
  });
})();
