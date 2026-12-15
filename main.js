(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Mobile nav toggle ---- */
  var navToggle = document.querySelector(".nav-toggle");
  var navList = document.getElementById("nav-list");
  if (navToggle && navList) {
    navToggle.addEventListener("click", function () {
      var open = navList.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navList.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navList.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Theme toggle ---- */
  var themeToggle = document.querySelector(".theme-toggle");
  var root = document.documentElement;

  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
    if (themeToggle) {
      var isDark = theme === "dark" ||
        (theme !== "light" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
      themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
      var label = themeToggle.querySelector(".theme-toggle-label");
      if (label) label.textContent = isDark ? "Light mode" : "Dark mode";
    }
  }

  var stored = null;
  try { stored = window.localStorage.getItem("theme"); } catch (e) { /* storage unavailable */ }
  applyTheme(stored);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = root.getAttribute("data-theme");
      var isDark = current === "dark" ||
        (!current && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
      var next = isDark ? "light" : "dark";
      applyTheme(next);
      try { window.localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
    });
  }

  /* ---- Footer year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---- Reveal-on-scroll (runs once per element) ---- */
  if (!reduceMotion && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(
      ".reveal-lines, .reveal-fade"
    );
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    targets.forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal-lines, .reveal-fade").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }


  /* ---- CV: filter bullets by skill; hover a bullet to see its skills ---- */
  var legend = document.querySelector(".skills-legend");
  if (legend) {
    var chips = {};
    legend.querySelectorAll("button[data-skill]").forEach(function (btn) {
      chips[btn.getAttribute("data-skill")] = btn;
    });
    var bullets = document.querySelectorAll(".cv-bullets li[data-skills]");
    var active = null;

    function skillsOf(li) { return li.getAttribute("data-skills").split(" "); }
    function chipLi(key) { return chips[key] && chips[key].parentNode; }

    function setActive(key) {
      active = key;
      Object.keys(chips).forEach(function (k) {
        var on = k === key;
        chips[k].setAttribute("aria-pressed", on ? "true" : "false");
        chips[k].parentNode.classList.toggle("is-active", on);
      });
      var group = key ? chipLi(key).getAttribute("data-group") : null;
      bullets.forEach(function (li) {
        var hit = !!key && skillsOf(li).indexOf(key) !== -1;
        li.classList.toggle("is-match", hit);
        if (hit) li.setAttribute("data-group", group); else li.removeAttribute("data-group");
        if (hit) { var d = li.closest("details"); if (d) d.open = true; }
      });
    }

    legend.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-skill]");
      if (!btn) return;
      var key = btn.getAttribute("data-skill");
      setActive(active === key ? null : key);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && active) setActive(null); });

    function relate(li, on) {
      skillsOf(li).forEach(function (k) { var c = chipLi(k); if (c) c.classList.toggle("is-related", on); });
    }
    bullets.forEach(function (li) {
      li.addEventListener("mouseenter", function () { relate(li, true); });
      li.addEventListener("mouseleave", function () { relate(li, false); });
    });
  }

  /* ---- Booking pop-up (Google Calendar scheduling) ---- */
  var dialog = document.getElementById("book-dialog");
  if (dialog) {
    var frame = dialog.querySelector(".book-frame");
    document.querySelectorAll("[data-book]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!frame.getAttribute("src")) frame.setAttribute("src", frame.getAttribute("data-src"));
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
        if (navToggle && navList) navList.classList.remove("is-open");
      });
    });
    dialog.querySelector(".book-close").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  }
})();
