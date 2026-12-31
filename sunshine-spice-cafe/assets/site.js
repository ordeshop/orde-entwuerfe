/* Sunshine Spice – Entwurf von ORDÉ. Menü am Handy, Öffnungsstatus (Zeitzone Boise, Idaho). */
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
  var datenEl = document.getElementById('zeiten-daten');
  if (!datenEl) return;
  var daten = JSON.parse(datenEl.textContent);
  var tage = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  var namen = {sun: 'Sunday', mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday'};
  function jetzt() {
    var teile = new Intl.DateTimeFormat('en-US', {timeZone: daten.zeitzone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'}).formatToParts(new Date());
    var t = {}; teile.forEach(function (p) { t[p.type] = p.value; });
    return {tag: t.weekday.toLowerCase().slice(0, 3), min: parseInt(t.hour, 10) * 60 + parseInt(t.minute, 10)};
  }
  function minuten(s) { var a = s.split(':'); return parseInt(a[0], 10) * 60 + parseInt(a[1], 10); }
  function uhr(s) { var m = minuten(s), h = Math.floor(m / 60), mm = m % 60; return (h % 12 || 12) + (mm ? ':' + String(mm).padStart(2, '0') : '') + (h < 12 ? ' am' : ' pm'); }
  var n = jetzt(); var text, offen = false;
  var heute = daten.woche[n.tag];
  if (heute && n.min >= minuten(heute[0]) && n.min < minuten(heute[1])) { offen = true; text = 'Open now until ' + uhr(heute[1]); }
  else {
    for (var i = 0; i < 8; i++) {
      var tag = tage[(tage.indexOf(n.tag) + i) % 7];
      var z = daten.woche[tag];
      if (!z) continue;
      if (i === 0 && n.min < minuten(z[0])) { text = 'Closed now · opens today at ' + uhr(z[0]); break; }
      if (i === 1) { text = 'Closed now · opens tomorrow at ' + uhr(z[0]); break; }
      if (i > 1) { text = 'Closed now · opens ' + namen[tag] + ' at ' + uhr(z[0]); break; }
    }
  }
  document.querySelectorAll('[data-status]').forEach(function (el) {
    el.textContent = text; el.hidden = false; if (offen) el.setAttribute('data-offen', 'ja');
  });
  document.querySelectorAll('tr[data-tag]').forEach(function (tr) {
    if (tr.getAttribute('data-tag').split(' ').indexOf(n.tag) >= 0) tr.classList.add('heute');
  });
})();
