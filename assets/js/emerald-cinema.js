/* Option 3 — Emerald Cinema interactions */
(function () {
  "use strict";
  var CFG = window.WEDDING_CONFIG || {};

  function get(path) {
    return path.split(".").reduce(function (acc, k) {
      return acc != null ? acc[k] : undefined;
    }, CFG);
  }
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var v = get(el.getAttribute("data-bind"));
    if (v != null) el.textContent = v;
  });

  /* Monogram initials */
  var mono = document.getElementById("introMonogram");
  var couple = CFG.couple || {};
  if (mono && couple.a && couple.b) {
    var initials = function (name) {
      var first = String(name).trim().split(/\s+/)[0] || "";
      return first ? first[0].toUpperCase() : "";
    };
    mono.textContent = initials(couple.a) + " & " + initials(couple.b);
  }

  /* Intro reveal */
  var intro = document.getElementById("cinemaIntro");
  var enterBtn = document.getElementById("enterCinema");
  function enter() {
    if (!document.body.classList.contains("is-intro")) return;
    document.body.classList.remove("is-intro");
    document.body.classList.add("is-revealed");
  }
  if (enterBtn) enterBtn.addEventListener("click", enter);
  if (intro) {
    intro.addEventListener("click", function (e) {
      if (e.target === intro) enter();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (document.body.classList.contains("is-intro") && (e.key === "Enter" || e.key === " " || e.key === "Escape")) {
      enter();
    }
  });

  /* Film strip */
  var strip = document.getElementById("filmStrip");
  if (strip) {
    (Array.isArray(CFG.photos) ? CFG.photos : []).forEach(function (p) {
      var fig = document.createElement("figure");
      fig.className = "film-frame";
      fig.innerHTML =
        '<img src="' + esc(p.src) + '" alt="' + esc(p.caption || "Couple photo") + '" loading="lazy" />' +
        "<figcaption>" + esc(p.caption || "") + "</figcaption>";
      strip.appendChild(fig);
    });
  }

  /* Map link */
  var mapLink = document.getElementById("cinemaMapLink");
  if (mapLink && CFG.venue && CFG.venue.mapUrl) {
    mapLink.href = CFG.venue.mapUrl;
    mapLink.hidden = false;
  }

  /* Palette */
  var palette = document.getElementById("cinemaPalette");
  if (palette && Array.isArray(CFG.palette)) {
    CFG.palette.forEach(function (p, i) {
      var fig = document.createElement("figure");
      fig.className = "cinema-swatch reveal";
      fig.style.setProperty("--delay", (i * 0.08) + "s");
      fig.innerHTML =
        '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + ' colour swatch" loading="lazy" />' +
        '<figcaption class="cinema-swatch-body">' +
        '<h3 class="cinema-swatch-name">' + esc(p.name) + '<span class="cinema-swatch-hex">' + esc(p.hex) + "</span></h3>" +
        '<p class="cinema-swatch-role">' + esc(p.role || "") + "</p>" +
        "</figcaption>";
      palette.appendChild(fig);
    });
  }

  /* Countdown */
  var target = CFG.date && CFG.date.iso ? new Date(CFG.date.iso) : null;
  var boxes = document.querySelectorAll("[data-cd]");
  var timer = null;
  function tick() {
    if (!target || isNaN(target.getTime())) return;
    var diff = Math.max(0, target.getTime() - Date.now());
    var secs = Math.floor(diff / 1000);
    var map = {
      days: Math.floor(secs / 86400),
      hours: Math.floor((secs % 86400) / 3600),
      minutes: Math.floor((secs % 3600) / 60),
      seconds: secs % 60
    };
    boxes.forEach(function (el) {
      var v = map[el.getAttribute("data-cd")];
      if (v != null) el.textContent = String(v).padStart(2, "0");
    });
  }
  if (target && !isNaN(target.getTime())) {
    tick();
    timer = window.setInterval(tick, 1000);
  }

  /* Reveal on scroll */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
