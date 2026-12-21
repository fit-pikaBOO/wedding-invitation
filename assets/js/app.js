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
      fig.innerHTML =
        '<div class="polaroid-photo">' +
        '<img src="' + escapeHtml(photo.src) + '" alt="' + escapeHtml(photo.caption || "Couple photo") + '" loading="lazy" />' +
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
        '<img src="' + escapeHtml(swatch.image) + '" alt="' + escapeHtml(swatch.name) + ' fabric colour swatch" loading="lazy" />' +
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
      fig.innerHTML =
        '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.alt || "Dress code outfit guide") + '" loading="lazy" />' +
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

  /* ---------- Falling petals ---------- */
  var canvas = document.getElementById("petals");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && !reduceMotion) {
    var ctx = canvas.getContext("2d");
    var petals = [];
    var colors = ["#ecd3a0", "#d4af6a", "#f4ead8", "#c7b37e", "#a9bfa4"];
    var width = 0;
    var height = 0;

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makePetal(randomY) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20,
        size: 5 + Math.random() * 7,
        speedY: 0.22 + Math.random() * 0.45,
        speedX: -0.25 + Math.random() * 0.5,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.006 + Math.random() * 0.012,
        swayAmp: 0.4 + Math.random() * 0.8,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.012,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 0.45 + Math.random() * 0.4
      };
    }

    function seed() {
      var count = width < 600 ? 15 : 26;
      petals = [];
      for (var i = 0; i < count; i++) petals.push(makePetal(true));
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.55);
      ctx.bezierCurveTo(p.size * 0.75, -p.size * 0.55, p.size * 0.75, p.size * 0.55, 0, p.size * 0.55);
      ctx.bezierCurveTo(-p.size * 0.75, p.size * 0.55, -p.size * 0.75, -p.size * 0.55, 0, -p.size * 0.55);
      ctx.fill();
      ctx.restore();
    }

    function frame() {
      ctx.clearRect(0, 0, width, height);
      petals.forEach(function (p) {
        p.sway += p.swaySpeed;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.sway) * p.swayAmp * 0.5;
        p.rot += p.rotSpeed;
        if (p.y > height + 25) {
          Object.assign(p, makePetal(false));
        }
        if (p.x < -30) p.x = width + 20;
        if (p.x > width + 30) p.x = -20;
        drawPetal(p);
      });
      window.requestAnimationFrame(frame);
    }

    resize();
    seed();
    frame();
    var resizeTimer = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resize();
        seed();
      }, 200);
    });
  }
})();
