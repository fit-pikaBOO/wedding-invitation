/* Option 2 — Our Story interactions */
(function () {
  "use strict";
  var CFG = window.WEDDING_CONFIG || {};

  function get(path) {
    return path.split(".").reduce(function (acc, k) {
      return acc == null ? undefined : acc[k];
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

  var photos = Array.isArray(CFG.photos) ? CFG.photos : [];
  document.querySelectorAll("[data-photo]").forEach(function (img) {
    var p = photos[parseInt(img.getAttribute("data-photo"), 10)];
    if (p) {
      img.src = p.src;
      img.alt = p.caption || "Couple photo";
    }
  });

  /* Photo carousel */
  var track = document.getElementById("storyTrack");
  var dotsWrap = document.getElementById("storyDots");
  var prev = document.getElementById("storyPrev");
  var next = document.getElementById("storyNext");
  var index = 0;

  if (track && photos.length) {
    photos.forEach(function (p) {
      var slide = document.createElement("div");
      slide.className = "car-slide";
      slide.innerHTML =
        '<div class="car-slide-inner">' +
        '<img src="' + esc(p.src) + '" alt="' + esc(p.caption || "Couple photo") + '" loading="lazy" />' +
        '<p class="car-caption">' + esc(p.caption || "") + "</p>" +
        "</div>";
      track.appendChild(slide);

      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "car-dot";
      dot.setAttribute("aria-label", "Photo " + (dotsWrap.children.length + 1));
      dot.addEventListener("click", function () { go(dotsWrap.children.length - 1); });
      if (dotsWrap) dotsWrap.appendChild(dot);
    });

    function go(i) {
      index = (i + photos.length) % photos.length;
      track.style.transform = "translateX(" + (-index * 100) + "%)";
      if (dotsWrap) {
        Array.prototype.forEach.call(dotsWrap.children, function (d, k) {
          d.classList.toggle("is-active", k === index);
        });
      }
    }
    if (prev) prev.addEventListener("click", function () { go(index - 1); });
    if (next) next.addEventListener("click", function () { go(index + 1); });
    go(0);
  }

  /* Palette swatches */
  var sw = document.getElementById("storyPalette");
  if (sw && Array.isArray(CFG.palette)) {
    CFG.palette.forEach(function (p) {
      var fig = document.createElement("figure");
      fig.className = "swatch reveal";
      fig.innerHTML =
        '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + ' colour swatch" loading="lazy" />' +
        '<figcaption class="swatch-body">' +
        '<h3 class="swatch-name">' + esc(p.name) + '<span class="swatch-hex">' + esc(p.hex) + "</span></h3>" +
        '<p class="swatch-role">' + esc(p.role || "") + "</p>" +
        "</figcaption>";
      sw.appendChild(fig);
    });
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

  /* Gentle petals */
  var canvas = document.getElementById("storyPetals");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && !reduce) {
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, petals = [];
    var colors = ["#f2cfc2", "#e9b7a4", "#f7e0d4", "#d9a38f", "#fff4ec"];

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function seed() {
      petals = [];
      var n = W < 600 ? 14 : 22;
      for (var i = 0; i < n; i++) {
        petals.push({
          x: Math.random() * W, y: Math.random() * H,
          r: 4 + Math.random() * 6, vy: 0.2 + Math.random() * 0.4,
          vx: -0.3 + Math.random() * 0.6, sway: Math.random() * 6.28,
          vs: 0.008 + Math.random() * 0.012, rot: Math.random() * 6.28,
          rs: (Math.random() - 0.5) * 0.012,
          c: colors[Math.floor(Math.random() * colors.length)],
          a: 0.4 + Math.random() * 0.4
        });
      }
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      petals.forEach(function (p) {
        p.sway += p.vs; p.x += p.vx + Math.sin(p.sway) * 0.4;
        p.y += p.vy; p.rot += p.rs;
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
        if (p.x < -20) p.x = W + 10;
        if (p.x > W + 20) p.x = -10;
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = p.a;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      window.requestAnimationFrame(frame);
    }
    resize(); seed(); frame();
    window.addEventListener("resize", resize);
  }
})();
