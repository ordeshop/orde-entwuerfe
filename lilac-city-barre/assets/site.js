// Lilac City Barre · Entwurf ORDÉ: Handy-Menü und Formular-Attrappe
(function () {
  var knopf = document.querySelector('.menue-knopf');
  var nav = document.querySelector('.navigation');
  if (knopf && nav) {
    var zu = function () { nav.classList.remove('offen'); knopf.setAttribute('aria-expanded', 'false'); };
    knopf.addEventListener('click', function () {
      var auf = knopf.getAttribute('aria-expanded') !== 'true';
      knopf.setAttribute('aria-expanded', String(auf));
      nav.classList.toggle('offen', auf);
      if (auf) { var a = nav.querySelector('a'); if (a) a.focus(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('offen')) { zu(); knopf.focus(); } });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) zu(); });
  }
  document.querySelectorAll('form[data-demo]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = f.querySelector('[aria-live]');
      if (m) m.textContent = 'This is a preview: nothing was sent.';
    });
  });
})();
