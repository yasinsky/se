(function () {
  "use strict";
  var root = document.documentElement;
  var modeBtn = document.querySelector("[data-toggle-mode]");
  // B is dark by default; A and C are light by default.
  var defaultMode = { a: "light", b: "dark", c: "light" };

  function setMode(mode) {
    root.setAttribute("data-mode", mode);
    modeBtn.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
    modeBtn.textContent = mode === "dark" ? "Light" : "Dark";
  }

  function setConcept(c) {
    root.setAttribute("data-concept", c);
    document.querySelectorAll("[data-set-concept]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set-concept") === c ? "true" : "false");
    });
    setMode(defaultMode[c]);
  }

  document.querySelectorAll("[data-set-concept]").forEach(function (b) {
    b.addEventListener("click", function () { setConcept(b.getAttribute("data-set-concept")); });
  });
  modeBtn.addEventListener("click", function () {
    setMode(root.getAttribute("data-mode") === "dark" ? "light" : "dark");
  });

  // Deep link: ?concept=b&mode=light (used for screenshots)
  var q = new URLSearchParams(location.search);
  setConcept(q.get("concept") || "a");
  if (q.get("mode")) setMode(q.get("mode"));
})();
