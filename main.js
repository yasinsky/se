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


  /* ---- CV: filter bullets by skill or tool; hover a bullet to see what it covers ---- */
  var cv = document.getElementById("experience");
  var legend = cv && cv.querySelector(".skills-legend");
  if (legend) {
    var bullets = cv.querySelectorAll(".cv-bullets li[data-id]");
    var active = null; /* { attr: "data-skill" | "data-tool", key: "..." } */
    var autoOpened = [];

    function listOf(li, attr) {
      var v = li.getAttribute(attr === "data-skill" ? "data-skills" : "data-tools");
      return v ? v.split("|") : [];
    }
    function chipsFor(attr, key, scope) {
      return Array.prototype.filter.call(scope.querySelectorAll("button[" + attr + "]"), function (b) {
        return b.getAttribute(attr) === key;
      });
    }

    function setActive(next) {
      active = next;
      cv.querySelectorAll(".cv-tags button").forEach(function (btn) {
        var attr = btn.hasAttribute("data-skill") ? "data-skill" : "data-tool";
        var on = !!next && next.attr === attr && btn.getAttribute(attr) === next.key;
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        btn.parentNode.classList.toggle("is-active", on);
      });
      autoOpened.forEach(function (d) { d.open = false; });
      autoOpened = [];
      cv.classList.toggle("is-filtering", !!next);
      var group = null;
      if (next) {
        var c = chipsFor(next.attr, next.key, legend)[0];
        group = c && c.parentNode.getAttribute("data-group");
      }
      bullets.forEach(function (li) {
        var hit = !!next && listOf(li, next.attr).indexOf(next.key) !== -1;
        li.classList.toggle("is-match", hit);
        if (hit) li.setAttribute("data-group", group); else li.removeAttribute("data-group");
        if (hit) {
          var d = li.closest("details");
          if (d && !d.open) { d.open = true; if (autoOpened.indexOf(d) === -1) autoOpened.push(d); }
        }
      });
    }

    cv.addEventListener("click", function (e) {
      var btn = e.target.closest(".cv-tags button");
      if (!btn) return;
      var attr = btn.hasAttribute("data-skill") ? "data-skill" : "data-tool";
      var key = btn.getAttribute(attr);
      var same = active && active.attr === attr && active.key === key;
      setActive(same ? null : { attr: attr, key: key });
    });
    /* a manual toggle takes the details out of the auto-open set */
    cv.querySelectorAll("details.cv-more").forEach(function (d) {
      d.addEventListener("toggle", function () {
        var i = autoOpened.indexOf(d);
        if (i !== -1 && !d.open) autoOpened.splice(i, 1);
      });
    });
    var tip = document.getElementById("skills-tip");
    var tipName = tip && tip.querySelector(".skills-tip-name");
    var tipCat = tip && tip.querySelector(".skills-tip-cat");
    var tipHint = tip && tip.querySelector(".skills-tip-hint");
    var catNames = { pmm: "Product marketing", crm: "Growth & lifecycle", build: "Building & operations", tool: "Tools" };
    var hoverGroup = null, hoverBtn = null;

    /* initial position: vertically centred on the filter block; sticky CSS then pins it under the header on scroll */
    function placeTip() {
      if (!tip || !deskMQ.matches) return;
      var side = tip.parentNode.getBoundingClientRect();
      var lg = legend.getBoundingClientRect();
      var mt = lg.top - side.top + lg.height / 2 - 36;
      tip.style.marginTop = Math.max(0, mt) + "px";
    }
    window.addEventListener("resize", function () { placeTip(); });

    function updateTip() {
      if (!tip) return;
      var hoverIsActive = !!active && !!hoverBtn && hoverBtn.getAttribute(active.attr) === active.key;
      if (hoverGroup && !hoverIsActive) {
        tipName.textContent = "";
        tipCat.textContent = catNames[hoverGroup] || "";
        tipHint.textContent = "Click to highlight where it was used";
        tip.setAttribute("data-group", hoverGroup);
        tip.classList.add("is-on");
      } else if (active) {
        var c = chipsFor(active.attr, active.key, legend)[0];
        var g = c && c.parentNode.getAttribute("data-group");
        var n = cv.querySelectorAll(".cv-bullets li.is-match").length;
        tipName.textContent = active.key;
        tipCat.textContent = (catNames[g] || "") + " \u00b7 " + n + (n === 1 ? " bullet" : " bullets");
        tipHint.textContent = "Click again or press Esc to clear";
        tip.setAttribute("data-group", g);
        tip.classList.add("is-on");
      } else {
        tip.classList.remove("is-on");
      }
      placeTip();
    }
    function showTip(e) {
      var btn = e.target.closest && e.target.closest(".cv-tags button");
      if (!btn) return;
      hoverBtn = btn;
      hoverGroup = btn.parentNode.getAttribute("data-group");
      updateTip();
    }
    function hideTip(e) {
      if (e.target.closest && e.target.closest(".cv-tags button")) { hoverGroup = null; hoverBtn = null; updateTip(); }
    }
    cv.addEventListener("mouseover", showTip);
    cv.addEventListener("mouseout", hideTip);
    cv.addEventListener("focusin", showTip);
    cv.addEventListener("focusout", hideTip);
    cv.addEventListener("click", function (e) {
      if (!e.target.closest(".cv-tags button")) return;
      if (e.target.closest(".skills-bar-panel")) { hoverGroup = null; hoverBtn = null; }
      updateTip();
      if (active) {
        var first = cv.querySelector(".cv-bullets li.is-match");
        if (first) first.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }
    });

    /* mobile: show only each role's top chips (most-used skills); the rest sit behind "+N more" */
    var TOP_N = 4;
    cv.querySelectorAll(".cv-role").forEach(function (role) {
      var ul = role.querySelector(".cv-tags");
      if (!ul) return;
      var counts = {};
      role.querySelectorAll(".cv-bullets li[data-skills]").forEach(function (li) {
        li.getAttribute("data-skills").split("|").forEach(function (k) { if (k) counts[k] = (counts[k] || 0) + 1; });
      });
      var items = Array.prototype.slice.call(ul.children);
      if (items.length <= TOP_N + 1) return;
      var ranked = items.slice().sort(function (a, b) {
        var ca = counts[a.firstElementChild.getAttribute("data-skill")] || 0;
        var cb = counts[b.firstElementChild.getAttribute("data-skill")] || 0;
        return cb - ca || items.indexOf(a) - items.indexOf(b);
      });
      ranked.slice(TOP_N).forEach(function (li) { li.setAttribute("data-extra", ""); });
      var hidden = items.length - TOP_N;
      var more = document.createElement("button");
      more.type = "button"; more.className = "cv-chips-more";
      more.textContent = "+" + hidden + " more skills";
      more.setAttribute("aria-expanded", "false");
      more.addEventListener("click", function () {
        var ex = ul.classList.toggle("is-expanded");
        more.textContent = ex ? "Show fewer" : "+" + hidden + " more skills";
        more.setAttribute("aria-expanded", ex ? "true" : "false");
      });
      ul.parentNode.insertBefore(more, ul.nextSibling);
    });

    /* mobile: bottom bar in the full list jumps to the work experience */
    var jump = cv.querySelector(".skills-jump");
    if (jump) jump.addEventListener("click", function () {
      legend.classList.remove("is-open");
      var tg = cv.querySelector(".skills-toggle");
      if (tg) tg.setAttribute("aria-expanded", "false");
      setTimeout(function () {
        document.getElementById("cv-list").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }, 0);
    });

    /* mobile: legend sits behind a toggle button that doubles as the active-filter tag */
    var toggle = cv.querySelector(".skills-toggle");
    function syncToggle() {
      if (!toggle) return;
      if (active) {
        var c = chipsFor(active.attr, active.key, legend)[0];
        toggle.textContent = active.key;
        toggle.setAttribute("data-group", c ? c.parentNode.getAttribute("data-group") : "");
        toggle.classList.add("is-active");
      } else {
        toggle.textContent = "See full list of skills";
        toggle.removeAttribute("data-group");
        toggle.classList.remove("is-active");
      }
    }
    if (toggle) {
      toggle.addEventListener("click", function () {
        if (active) { setActive(null); updateTip(); syncToggle(); return; }
        var open = legend.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      legend.addEventListener("click", function (e) {
        if (!e.target.closest(".cv-tags button")) return;
        legend.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
      cv.addEventListener("click", function () { setTimeout(syncToggle, 0); });
      document.addEventListener("keydown", function () { setTimeout(syncToggle, 0); });
      cv.addEventListener("dblclick", function () { setTimeout(syncToggle, 0); });
    }

    /* ---- compact sticky bar: category buttons open a chip panel ---- */
    var syncBar = function () {};
    var bar = document.getElementById("skills-bar");
    var deskMQ = window.matchMedia("(min-width: 861px) and (min-height: 640px)");
    if (bar) {
      var inner = document.createElement("div");
      inner.className = "skills-bar-inner";
      var activeBtn = document.createElement("button");
      activeBtn.type = "button"; activeBtn.className = "skills-bar-active"; activeBtn.hidden = true;
      var panel = document.createElement("div");
      panel.className = "skills-bar-panel"; panel.hidden = true;
      var catBtns = [];
      legend.querySelectorAll(".skills-group").forEach(function (grp) {
        var label = grp.querySelector(".fit-label").textContent;
        var g = grp.querySelector("li").getAttribute("data-group");
        var cb = document.createElement("button");
        cb.type = "button"; cb.className = "skills-bar-cat"; cb.textContent = label;
        cb.setAttribute("data-group", g); cb.setAttribute("aria-expanded", "false");
        var list = grp.querySelector(".cv-tags").cloneNode(true);
        list.hidden = true;
        panel.appendChild(list);
        cb.addEventListener("click", function () {
          var open = cb.getAttribute("aria-expanded") === "true";
          closePanel();
          if (!open) { cb.setAttribute("aria-expanded", "true"); list.hidden = false; panel.hidden = false; }
        });
        catBtns.push({ btn: cb, list: list });
        inner.appendChild(cb);
      });
      inner.appendChild(activeBtn);
      inner.appendChild(panel);
      bar.appendChild(inner);

      function closePanel() {
        panel.hidden = true;
        catBtns.forEach(function (c) { c.btn.setAttribute("aria-expanded", "false"); c.list.hidden = true; });
      }
      /* choosing a chip in the panel closes it */
      panel.addEventListener("click", function (e) { if (e.target.closest("button")) closePanel(); });
      document.addEventListener("click", function (e) { if (!e.target.closest(".skills-bar")) closePanel(); });
      activeBtn.addEventListener("click", function () { setActive(null); updateTip(); syncBar(); });

      syncBar = function () {
        if (active) {
          var c = chipsFor(active.attr, active.key, legend)[0];
          activeBtn.setAttribute("data-group", c ? c.parentNode.getAttribute("data-group") : "");
          activeBtn.textContent = active.key + " \u00d7";
          activeBtn.hidden = false;
        } else { activeBtn.hidden = true; }
        var on = deskMQ.matches && legend.getBoundingClientRect().bottom < 72;
        bar.classList.toggle("is-on", on);
        cv.style.setProperty("--legend-h", on ? inner.offsetHeight + "px" : "0px");
        var hh = 0;
        cv.querySelectorAll(".cv-head").forEach(function (h) { hh = Math.max(hh, h.offsetHeight); });
        cv.style.setProperty("--head-h", deskMQ.matches ? hh + "px" : "0px");
        var ch = 0;
        cv.querySelectorAll(".cv-role .cv-tags").forEach(function (t) { ch = Math.max(ch, t.offsetHeight); });
        cv.style.setProperty("--chips-h", deskMQ.matches ? ch + "px" : "0px");
      };
      cv.addEventListener("click", function () { setTimeout(syncBar, 0); });
      window.addEventListener("scroll", syncBar, { passive: true });
      window.addEventListener("resize", syncBar);
      syncBar();
    }

    /* double-clicking a highlighted bullet means they found it: clear the filter, keep the role open */
    cv.addEventListener("dblclick", function (e) {
      var li = e.target.closest(".cv-bullets li.is-match");
      if (!li || !active) return;
      if (window.getSelection) window.getSelection().removeAllRanges();
      autoOpened = [];
      setActive(null);
      updateTip();
      syncBar();
    });

    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && active) { setActive(null); updateTip(); syncBar(); } });

    function relate(li, on) {
      listOf(li, "data-skill").forEach(function (k) {
        chipsFor("data-skill", k, legend).forEach(function (b) { b.parentNode.classList.toggle("is-related", on); });
      });
      listOf(li, "data-tool").forEach(function (k) {
        chipsFor("data-tool", k, legend).forEach(function (b) { b.parentNode.classList.toggle("is-related", on); });
      });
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
