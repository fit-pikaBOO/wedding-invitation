/* ------------------------------------------------------------------
   The Letter — main interactions
   ------------------------------------------------------------------ */
(function () {
  "use strict";

  var CFG = window.WEDDING_CONFIG || {};

  /* ---------- Helpers ---------- */
  function get(path) {
    return path.split(".").reduce(function (acc, key) {
      return acc == null ? undefined : acc[key];
    }, CFG);
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------- Invite link personalization ---------- */
  var params = new URLSearchParams(window.location.search);
  var inviteTo = (params.get("to") || "").trim();
  var inviteCode = (params.get("code") || params.get("rsvp") || "").trim();
  var inviteMax = parseInt(params.get("max") || params.get("guests") || "", 10) || 0;
  window.WEDDING_INVITE = { name: inviteTo, code: inviteCode, max: inviteMax };

  /* ---------- Bind config text ---------- */
  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var value = get(el.getAttribute("data-bind"));
    if (value != null) el.textContent = value;
  });

  var couple = CFG.couple || {};
  if (couple.a && couple.b) {
    document.title = couple.a + " & " + couple.b + " — Wedding Invitation";
  }

  if (inviteTo) {
    var greeting = document.getElementById("greeting");
    if (greeting) {
      greeting.textContent = "Dear " + inviteTo + ",";
      greeting.hidden = false;
    }
  }

  /* ---------- Photo strip ---------- */
  var strip = document.getElementById("photoStrip");
  if (strip) {
    var photos = Array.isArray(CFG.photos) ? CFG.photos : [];
    photos.forEach(function (photo) {
      var fig = document.createElement("figure");
      fig.className = "polaroid";
      var dims = photo.width && photo.height
        ? ' width="' + photo.width + '" height="' + photo.height + '"'
        : "";
      var srcset = photo.srcset
        ? ' srcset="' + escapeHtml(photo.srcset) + '" sizes="(max-width: 480px) 140px, 180px"'
        : "";
      fig.innerHTML =
        '<div class="polaroid-photo">' +
        '<img src="' + escapeHtml(photo.src) + '"' + srcset + dims +
        ' alt="' + escapeHtml(photo.caption || "Couple photo") + '" loading="lazy" decoding="async" />' +
        "</div>" +
        '<figcaption class="polaroid-caption">' + escapeHtml(photo.caption || "") + "</figcaption>";
      strip.appendChild(fig);
    });
  }

  /* ---------- Attire palette ---------- */
  var paletteGrid = document.getElementById("paletteGrid");
  if (paletteGrid) {
    var palette = Array.isArray(CFG.palette) ? CFG.palette : [];
    palette.forEach(function (swatch, index) {
      var card = document.createElement("figure");
      card.className = "palette-card reveal";
      card.style.setProperty("--delay", (index * 0.08) + "s");
      card.innerHTML =
        '<div class="palette-swatch">' +
        '<img src="' + escapeHtml(swatch.image) + '" alt="' + escapeHtml(swatch.name) + ' fabric colour swatch" loading="lazy" decoding="async" />' +
        "</div>" +
        '<div class="palette-body">' +
        '<div class="palette-top">' +
        '<h4 class="palette-name">' + escapeHtml(swatch.name) + "</h4>" +
        '<span class="palette-hex"><span class="palette-chip" style="background:' + escapeHtml(swatch.hex) + '"></span>' + escapeHtml(swatch.hex) + "</span>" +
        "</div>" +
        '<p class="palette-role">' + escapeHtml(swatch.role || "") + "</p>" +
        '<p class="palette-tips">' + escapeHtml(swatch.tips || "") + "</p>" +
        "</div>";
      paletteGrid.appendChild(card);
    });
  }

  /* ---------- Dress code outfit guide ---------- */
  var attireGuide = document.getElementById("attireGuide");
  if (attireGuide) {
    var guide = CFG.dressCode && Array.isArray(CFG.dressCode.guide) ? CFG.dressCode.guide : [];
    guide.forEach(function (item, index) {
      var fig = document.createElement("figure");
      fig.className = "attire-card reveal";
      fig.style.setProperty("--delay", (index * 0.1) + "s");
      var dims = item.width && item.height
        ? ' width="' + item.width + '" height="' + item.height + '"'
        : "";
      var srcset = item.srcset
        ? ' srcset="' + escapeHtml(item.srcset) + '" sizes="(max-width: 760px) calc(100vw - 2rem), 380px"'
        : "";
      fig.innerHTML =
        '<img src="' + escapeHtml(item.image) + '"' + srcset + dims +
        ' alt="' + escapeHtml(item.alt || "Dress code outfit guide") + '" loading="lazy" decoding="async" />' +
        '<figcaption class="attire-caption">' + escapeHtml(item.caption || "") + "</figcaption>";
      attireGuide.appendChild(fig);
    });
    if (!guide.length) attireGuide.hidden = true;
  }

  /* ---------- Gifts ---------- */
  var gifts = CFG.gifts || {};
  var giftQr = document.getElementById("giftQrImg");
  if (giftQr && gifts.qrImage) {
    giftQr.src = gifts.qrImage;
  }
  var giftAccounts = document.getElementById("giftAccounts");
  if (giftAccounts && Array.isArray(gifts.accounts)) {
    gifts.accounts.forEach(function (acc) {
      var row = document.createElement("div");
      row.className = "gift-row";
      row.innerHTML =
        '<span class="gift-label">' + escapeHtml(acc.label || "") + "</span>" +
        '<span class="gift-value">' + escapeHtml(acc.value || "") + "</span>";
      giftAccounts.appendChild(row);
    });
  }

  /* ---------- Venue caricature ---------- */
  var venueArt = document.getElementById("venueArt");
  if (venueArt && CFG.venue && CFG.venue.image) {
    venueArt.src = CFG.venue.image;
    if (CFG.venue.imageSrcset) {
      venueArt.setAttribute("srcset", CFG.venue.imageSrcset);
      venueArt.setAttribute("sizes", "(max-width: 820px) calc(100vw - 2rem), 820px");
    }
    if (CFG.venue.imageAlt) venueArt.alt = CFG.venue.imageAlt;
    if (CFG.venue.imageWidth) venueArt.setAttribute("width", CFG.venue.imageWidth);
    if (CFG.venue.imageHeight) venueArt.setAttribute("height", CFG.venue.imageHeight);
  }

  /* ---------- Map link ---------- */
  var mapLink = document.getElementById("mapLink");
  if (mapLink && CFG.venue && CFG.venue.mapUrl) {
    mapLink.href = CFG.venue.mapUrl;
    mapLink.hidden = false;
  }

  /* ---------- Envelope opening ---------- */
  var body = document.body;
  var letter = document.getElementById("letter");
  var envelope = document.getElementById("envelope");
  var seal = document.getElementById("openLetter");
  var opened = false;

  function openLetter() {
    if (opened) return;
    opened = true;
    body.classList.add("is-opening");

    var finish = function () {
      if (letter) letter.hidden = false;
      body.classList.remove("is-closed", "is-opening");
      body.classList.add("is-open");
      window.scrollTo(0, 0);
      setupReveal();
    };

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) finish();
    else window.setTimeout(finish, 1050);
  }

  if (seal) seal.addEventListener("click", function (e) {
    e.stopPropagation();
    openLetter();
  });
  if (envelope) envelope.addEventListener("click", openLetter);
  document.addEventListener("keydown", function (e) {
    if (!opened && (e.key === "Enter" || e.key === " ")) {
      openLetter();
    }
  });

  /* ---------- Scroll reveal ---------- */
  var revealReady = false;
  function setupReveal() {
    if (revealReady) return;
    revealReady = true;
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Countdown ---------- */
  var countdown = document.getElementById("countdown");
  var target = CFG.date && CFG.date.iso ? new Date(CFG.date.iso) : null;
  var timer = null;

  function tickCountdown() {
    if (!countdown || !target || isNaN(target.getTime())) return;
    var diff = target.getTime() - Date.now();
    if (diff <= 0) {
      countdown.hidden = true;
      if (timer) window.clearInterval(timer);
      return;
    }
    var days = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var minutes = Math.floor((diff % 3600000) / 60000);
    var map = { days: days, hours: hours, minutes: minutes };
    countdown.querySelectorAll("[data-cd]").forEach(function (el) {
      var v = map[el.getAttribute("data-cd")];
      if (v != null) el.textContent = v;
    });
    countdown.hidden = false;
  }

  if (target && !isNaN(target.getTime())) {
    tickCountdown();
    timer = window.setInterval(tickCountdown, 30000);
  }

  /* ---------- Falling petals, olive leaves, confetti & tiny hearts ---------- */
  var canvas = document.getElementById("petals");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);

  if (canvas && !reduceMotion) {
    var ctx = canvas.getContext("2d");
    var particles = [];
    var petalColors = ["#ecd3a0", "#d4af6a", "#f4ead8", "#c7b37e", "#a9bfa4", "#8b9a62", "#f0c9b8"];
    var petalShapes = ["dogCream", "dogApricot", "petal", "petal", "leaf", "confetti", "heart", "sparkle", "petal", "leaf", "confetti", "heart"];
    var width = 0;
    var height = 0;
    var rafId = null;

    /* Cute Pippa & Zoey caricature sprites for the falling animation */
    var dogSources = (CFG.pets && CFG.pets.caricatures) || {
      cream: "assets/caricature/dog-cream.svg",
      apricot: "assets/caricature/dog-apricot.svg"
    };
    var dogSprites = {};
    Object.keys(dogSources).forEach(function (key) {
      var sprite = new Image();
      sprite.decoding = "async";
      sprite.onload = function () { dogSprites[key] = sprite; };
      sprite.src = dogSources[key];
    });

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeParticle(randomY) {
      var shape = petalShapes[Math.floor(Math.random() * petalShapes.length)];
      var isDog = shape === "dogCream" || shape === "dogApricot";
      var base = isDog ? 13 + Math.random() * 7
        : shape === "confetti" ? 4.5 + Math.random() * 4.5
        : shape === "sparkle" ? 3.5 + Math.random() * 3.5
        : shape === "heart" ? 4 + Math.random() * 4
        : 5 + Math.random() * 6.5;
      return {
        shape: shape,
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -36,
        size: base,
        speedY: isDog ? 0.2 + Math.random() * 0.32 : 0.22 + Math.random() * 0.5 + (base > 8 ? 0.12 : 0),
        speedX: -0.22 + Math.random() * 0.44,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.006 + Math.random() * 0.011,
        swayAmp: isDog ? 0.45 + Math.random() * 0.65 : 0.35 + Math.random() * 0.75,
        rot: isDog ? (Math.random() - 0.5) * 0.55 : Math.random() * Math.PI * 2,
        rotSpeed: isDog ? (Math.random() - 0.5) * 0.006 : (Math.random() - 0.5) * (shape === "confetti" ? 0.035 : 0.016),
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
        alpha: isDog ? 0.84 + Math.random() * 0.14 : 0.5 + Math.random() * 0.38
      };
    }

    function seed() {
      var count = width < 600 ? 18 : 32;
      if (saveData) count = Math.min(count, 10);
      particles = [];
      for (var i = 0; i < count; i++) particles.push(makeParticle(true));
    }

    function drawParticle(p) {
      var s = p.size;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      if (p.shape === "dogCream" || p.shape === "dogApricot") {
        var sprite = dogSprites[p.shape === "dogCream" ? "cream" : "apricot"];
        if (sprite) {
          var d = s * 2.25;
          ctx.drawImage(sprite, -d / 2, -d / 2, d, d);
        }
        ctx.restore();
        return;
      }
      ctx.fillStyle = p.color;
      ctx.beginPath();
      if (p.shape === "petal") {
        ctx.moveTo(0, -s * 0.62);
        ctx.bezierCurveTo(s * 0.82, -s * 0.5, s * 0.8, s * 0.5, 0, s * 0.68);
        ctx.bezierCurveTo(-s * 0.8, s * 0.5, -s * 0.82, -s * 0.5, 0, -s * 0.62);
        ctx.fill();
        ctx.globalAlpha = p.alpha * 0.45;
        ctx.strokeStyle = "#fffdf8";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.38);
        ctx.quadraticCurveTo(s * 0.16, 0, 0, s * 0.44);
        ctx.stroke();
      } else if (p.shape === "leaf") {
        ctx.moveTo(0, -s * 0.85);
        ctx.bezierCurveTo(s * 0.7, -s * 0.35, s * 0.72, s * 0.4, 0, s * 0.92);
        ctx.bezierCurveTo(-s * 0.72, s * 0.4, -s * 0.7, -s * 0.35, 0, -s * 0.85);
        ctx.fill();
        ctx.globalAlpha = p.alpha * 0.5;
        ctx.strokeStyle = "#f4ead8";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.62);
        ctx.lineTo(0, s * 0.68);
        ctx.stroke();
      } else if (p.shape === "confetti") {
        var w = s * 1.35, h = s * 0.55, r = h * 0.35;
        ctx.moveTo(-w / 2 + r, -h / 2);
        ctx.lineTo(w / 2 - r, -h / 2);
        ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
        ctx.lineTo(w / 2, h / 2 - r);
        ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
        ctx.lineTo(-w / 2 + r, h / 2);
        ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
        ctx.lineTo(-w / 2, -h / 2 + r);
        ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
        ctx.fill();
      } else if (p.shape === "heart") {
        var hs = s * 0.95;
        ctx.moveTo(0, hs * 0.72);
        ctx.bezierCurveTo(-hs * 1.35, -hs * 0.08, -hs * 0.45, -hs * 1.05, 0, -hs * 0.32);
        ctx.bezierCurveTo(hs * 0.45, -hs * 1.05, hs * 1.35, -hs * 0.08, 0, hs * 0.72);
        ctx.fill();
      } else {
        ctx.moveTo(0, -s);
        ctx.quadraticCurveTo(s * 0.16, -s * 0.16, s, 0);
        ctx.quadraticCurveTo(s * 0.16, s * 0.16, 0, s);
        ctx.quadraticCurveTo(-s * 0.16, s * 0.16, -s, 0);
        ctx.quadraticCurveTo(-s * 0.16, -s * 0.16, 0, -s);
        ctx.fill();
      }
      ctx.restore();
    }

    function frame() {
      rafId = null;
      if (document.hidden) return;
      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.sway += p.swaySpeed;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.sway) * p.swayAmp * 0.5;
        p.rot += p.rotSpeed;
        if (p.y > height + 30) {
          Object.assign(p, makeParticle(false));
        }
        if (p.x < -35) p.x = width + 25;
        if (p.x > width + 35) p.x = -25;
        drawParticle(p);
      }
      rafId = window.requestAnimationFrame(frame);
    }

    function start() {
      if (rafId == null && !document.hidden) rafId = window.requestAnimationFrame(frame);
    }

    resize();
    seed();
    start();

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resize();
        seed();
      }, 200);
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        if (rafId != null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        start();
      }
    });
  }
})();
