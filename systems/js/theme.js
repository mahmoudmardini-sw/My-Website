/* Mardini Systems — day/night theme toggle (shared key with the portfolio) */
(function () {
  "use strict";
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  var meta = document.querySelector('meta[name="theme-color"]');
  var COLORS = { day: "#E1CEB4", night: "#15110D" };
  var LABEL_TO_NIGHT = "Zum Nachtmodus wechseln";
  var LABEL_TO_DAY = "Zum Tagmodus wechseln";

  function apply(theme, persist) {
    var value = theme === "night" ? "night" : "day";
    root.dataset.theme = value;
    if (meta) meta.setAttribute("content", COLORS[value]);
    if (btn) {
      var label = value === "night" ? LABEL_TO_DAY : LABEL_TO_NIGHT;
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    }
    if (persist) {
      try { localStorage.setItem("mm-theme", value); } catch (e) {}
    }
  }

  if (btn) {
    btn.addEventListener("click", function () {
      apply(root.dataset.theme === "night" ? "day" : "night", true);
    });
    apply(root.dataset.theme === "night" ? "night" : "day", false);
  }
})();
