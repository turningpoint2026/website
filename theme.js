/* Theme toggle: Auto (follows the system), Dark, Light. Storage may be blocked; the page works without it. */
(function () {
  var root = document.documentElement;
  try { var t = localStorage.getItem("theme"); if (t === "dark" || t === "light") root.setAttribute("data-theme", t); } catch (e) {}
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme");
    if (!btn) return;
    var order = ["auto", "dark", "light"];
    function current() { return root.getAttribute("data-theme") || "auto"; }
    function label() {
      var c = current();
      btn.textContent = "Theme: " + (c === "auto" ? "Auto" : c === "dark" ? "Dark" : "Light");
    }
    btn.addEventListener("click", function () {
      var next = order[(order.indexOf(current()) + 1) % order.length];
      if (next === "auto") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", next);
      try { if (next === "auto") localStorage.removeItem("theme"); else localStorage.setItem("theme", next); } catch (e) {}
      label();
    });
    label();
  });
})();
