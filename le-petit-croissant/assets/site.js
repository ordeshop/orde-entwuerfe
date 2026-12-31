/* Le Petit Croissant – Entwurf von ORDÉ. Menü am Handy, Öffnungsstatus (Zeitzone Greenville, SC). */
(function () {
  "use strict";
  var knopf = document.querySelector(".menue-knopf"), navi = document.getElementById("navi"), schleier = null;
  function zu() {
    navi.classList.remove("offen"); knopf.setAttribute("aria-expanded", "false"); knopf.textContent = "Menu";
    if (schleier) { schleier.remove(); schleier = null; }
  }
  if (knopf && navi) {
    knopf.addEventListener("click", function () {
      if (navi.classList.contains("offen")) { zu(); knopf.focus(); return; }
      navi.classList.add("offen"); knopf.setAttribute("aria-expanded", "true"); knopf.textContent = "Close";
      schleier = document.createElement("div"); schleier.className = "schleier"; schleier.addEventListener("click", zu);
      document.body.appendChild(schleier);
      var a = navi.querySelector("a"); if (a) a.focus();
    });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && navi.classList.contains("offen")) { zu(); knopf.focus(); } });
  }
  var daten = document.getElementById("zeiten-daten");
  if (!daten) return;
  var z = JSON.parse(daten.textContent), tage = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  var namen = { sun: "Sunday", mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday" };
  var jetzt;
  try {
    var t = {};
    new Intl.DateTimeFormat("en-US", { timeZone: z.zeitzone, weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (p) { t[p.type] = p.value; });
    jetzt = { tag: t.weekday.toLowerCase().slice(0, 3), min: (parseInt(t.hour, 10) % 24) * 60 + parseInt(t.minute, 10) };
  } catch (err) { return; }
  function m(s) { var a = s.split(":"); return +a[0] * 60 + +a[1]; }
  function uhr(s) { var x = m(s), h = Math.floor(x / 60), mm = x % 60, ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12; return h + (mm ? ":" + (mm < 10 ? "0" : "") + mm : "") + " " + ap; }
  var heute = z.woche[jetzt.tag], text = "", offen = false;
  if (heute && jetzt.min >= m(heute[0]) && jetzt.min < m(heute[1])) { offen = true; text = "Open now · until " + uhr(heute[1]); }
  else if (heute && jetzt.min < m(heute[0])) { text = "Opens today at " + uhr(heute[0]); }
  else {
    var i = tage.indexOf(jetzt.tag);
    for (var n = 1; n <= 7; n++) { var tag = tage[(i + n) % 7]; if (z.woche[tag]) { text = "Closed now · opens " + (n === 1 ? "tomorrow" : namen[tag]) + " at " + uhr(z.woche[tag][0]); break; } }
  }
  document.querySelectorAll("[data-status]").forEach(function (el) { el.textContent = text; el.setAttribute("data-offen", offen ? "1" : "0"); el.hidden = !text; });
  document.querySelectorAll("tr[data-tag]").forEach(function (tr) { if (tr.getAttribute("data-tag").split(" ").indexOf(jetzt.tag) > -1) tr.classList.add("ist-heute"); });
})();
