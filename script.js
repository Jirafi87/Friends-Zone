// Theme toggle: persists light/dark choice in localStorage.
(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("wl-theme"); } catch (e) {}
  root.setAttribute("data-theme", stored === "light" ? "light" : "dark");

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("theme-toggle");
    if (!toggle) return;
    toggle.checked = root.getAttribute("data-theme") === "dark";
    toggle.addEventListener("change", function () {
      var theme = toggle.checked ? "dark" : "light";
      root.setAttribute("data-theme", theme);
      try { localStorage.setItem("wl-theme", theme); } catch (e) {}
    });
  });
})();
