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

  /* ---- Problems carousel ---- */
  var track = document.querySelector(".carousel-track");
  if (track) {
    var slides = track.children;
    var count = document.querySelector(".carousel-count");
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var current = function () {
      var w = slides[0].getBoundingClientRect().width + 16;
      return Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / w)));
    };
    track.addEventListener("scroll", function () {
      count.textContent = pad(current() + 1) + " / " + slides.length;
    }, { passive: true });
    document.querySelectorAll(".carousel-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var i = Math.min(slides.length - 1, Math.max(0, current() + Number(b.getAttribute("data-dir"))));
        track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: reduceMotion ? "auto" : "smooth" });
      });
    });
  }
})();
