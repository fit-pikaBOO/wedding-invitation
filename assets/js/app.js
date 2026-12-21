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

  /* ---------- Invite link personalization: code-only, resolved from the Sheet ---------- */
  var params = new URLSearchParams(window.location.search);
  var inviteCode = (params.get("code") || params.get("rsvp") || "").trim().toUpperCase();
  window.WEDDING_INVITE = { code: inviteCode, name: "", max: 0, verified: false };

  /* Ignore and strip legacy editable params (to / max / guests) so guest name
     and seat cap always come from the private Google Sheet row for this code. */
  if (inviteCode && (params.has("to") || params.has("max") || params.has("guests") || params.has("rsvp"))) {
    try {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + "?code=" + encodeURIComponent(inviteCode) + window.location.hash
      );
    } catch (e) { /* history unavailable — params are still ignored */ }
  }

  window.WEDDING_INVITE_READY = (function () {
    if (!inviteCode) return Promise.resolve({ ok: false, error: "missing_code" });
    var endpoint = ((CFG.rsvp || {}).endpoint || "").trim();
    if (!endpoint) return Promise.resolve({ ok: false, error: "no_endpoint" });
    var lookupUrl = endpoint +
      (endpoint.indexOf("?") === -1 ? "?" : "&") +
      "lookup=" + encodeURIComponent(inviteCode) +
      "&_=" + Date.now();

    return fetch(lookupUrl, { method: "GET", cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("lookup_http");
        return res.text();
      })
      .then(function (text) {
        var data;
        try { data = JSON.parse(text); } catch (e) { throw new Error("lookup_json"); }
        if (!data || data.ok !== true || !data.name) throw new Error("invalid_code");
        var maxGuests = parseInt(data.maxGuests, 10);
        if (!(maxGuests >= 1)) maxGuests = 1;
        maxGuests = Math.min(10, maxGuests);
        var profile = { ok: true, name: String(data.name), maxGuests: maxGuests };
        window.WEDDING_INVITE.name = profile.name;
        window.WEDDING_INVITE.max = maxGuests;
        window.WEDDING_INVITE.verified = true;
        var greeting = document.getElementById("greeting");
        if (greeting) {
          greeting.textContent = "Dear " + profile.name + ",";
          greeting.hidden = false;
        }
        return profile;
      })
      .catch(function () {
        return { ok: false, error: "lookup_failed" };
      });
  })();

  /* ---------- Bind config text ---------- */
  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var value = get(el.getAttribute("data-bind"));
    if (value != null) el.textContent = value;
  });

  var couple = CFG.couple || {};
  if (couple.a && couple.b) {
    document.title = couple.a + " & " + couple.b + " — Wedding Invitation";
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
        ? ' srcset="' + escapeHtml(item.srcset) + '" sizes="(max-width: 760px) calc(100vw - 2rem), 760px"'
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
  var giftQrs = document.getElementById("giftQrs");
  if (giftQrs && Array.isArray(gifts.qrs)) {
    gifts.qrs.forEach(function (qr, index) {
      var card = document.createElement("figure");
      card.className = "gift-qr-card reveal";
      card.style.setProperty("--delay", (index * 0.08) + "s");
      var dims = qr.width && qr.height ? ' width="' + qr.width + '" height="' + qr.height + '"' : "";
      card.innerHTML =
        '<div class="gift-qr">' +
        '<img src="' + escapeHtml(qr.image) + '" alt="' + escapeHtml(qr.alt || (qr.label || "Gift") + " QR code") + '"' + dims + ' loading="lazy" decoding="async" />' +
        '</div>' +
        '<figcaption class="gift-qr-card-cap">' +
        '<span class="gift-label">' + escapeHtml(qr.label || "") + "</span>" +
        '<span class="gift-value">' + escapeHtml(qr.meta || "") + "</span>" +
        "</figcaption>";
      giftQrs.appendChild(card);
    });
  }

  /* ---------- Wedding party ---------- */
  var partyGrid = document.getElementById("partyGrid");
  if (partyGrid && Array.isArray(CFG.weddingParty)) {
    CFG.weddingParty.forEach(function (person, index) {
      var card = document.createElement("article");
      card.className = "party-card reveal";
      card.style.setProperty("--delay", (index * 0.08) + "s");
      card.innerHTML =
        '<span class="party-mark" aria-hidden="true">✦</span>' +
        '<p class="party-role">' + escapeHtml(person.role || "") + "</p>" +
        '<h4 class="party-name">' + escapeHtml(person.name || "") + "</h4>";
      partyGrid.appendChild(card);
    });
  }

  /* ---------- Ninongs & Ninangs ---------- */
  var sponsorsGrid = document.getElementById("sponsorsGrid");
  if (sponsorsGrid && Array.isArray(CFG.sponsors)) {
    CFG.sponsors.forEach(function (group) {
      if (!Array.isArray(group) || !group.length) return;
      var parts = group.map(function (n) { return escapeHtml(n); });
      var text = parts.length === 1
        ? parts[0]
        : parts.slice(0, -1).join(", ") + ' <span class="amp">&amp;</span> ' + parts[parts.length - 1];
      var card = document.createElement("div");
      card.className = "sponsor-card";
      card.innerHTML = text;
      sponsorsGrid.appendChild(card);
    });
  }

  /* ---------- Venue watercolors (garden + Fleur De Lis) ---------- */
  function setWatercolorArt(img, src, srcset, alt, width, height) {
    if (!img || !src) return;
    img.src = src;
    if (srcset) {
      img.setAttribute("srcset", srcset);
      img.setAttribute("sizes", "(max-width: 760px) calc(100vw - 2rem), 390px");
    }
    if (alt) img.alt = alt;
    if (width) img.setAttribute("width", width);
    if (height) img.setAttribute("height", height);
  }
  var v = CFG.venue || {};
  setWatercolorArt(document.getElementById("gateArt"), v.gateImage, v.gateSrcset, v.gateAlt, v.gateWidth, v.gateHeight);
  setWatercolorArt(document.getElementById("gardenArt"), v.gardenImage, v.gardenSrcset, v.gardenAlt, v.gardenWidth, v.gardenHeight);
  setWatercolorArt(document.getElementById("venueArt"), v.image, v.imageSrcset, v.imageAlt, v.imageWidth, v.imageHeight);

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
    try { document.dispatchEvent(new Event("wedding:open")); } catch (e) {}

    var finish = function () {
      if (letter) letter.hidden = false;
      body.classList.remove("is-closed", "is-opening");
      body.classList.add("is-open");
      window.scrollTo(0, 0);
      setupReveal();
    };

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) finish();
    else window.setTimeout(finish, 1650);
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

  /* ---------- Falling white lilies, petals, confetti, hearts & Pippa/Zoey ---------- */
  var canvas = document.getElementById("petals");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);

  if (canvas && !reduceMotion) {
    var ctx = canvas.getContext("2d");
    var particles = [];
    var petalColors = ["#ecd3a0", "#d4af6a", "#f4ead8", "#c7b37e", "#a9bfa4", "#8b9a62", "#f0c9b8"];
    var petalShapes = [
      "dogPippa", "dogZoey", "lily", "lily",
      "petal", "confetti", "heart", "dogPippa",
      "lily", "dogZoey", "petal", "lily",
      "confetti", "heart", "dogPippa", "dogZoey",
      "lily", "petal"
    ];
    var width = 0;
    var height = 0;
    var rafId = null;

    /* Cute Pippa & Zoey + white lily sprites for the falling animation */
    var spriteSources = {};
    var dogSources = (CFG.pets && CFG.pets.caricatures) || {
      pippa: "assets/caricature/pippa.svg",
      zoey: "assets/caricature/zoey.svg"
    };
    Object.keys(dogSources).forEach(function (key) { spriteSources[key] = dogSources[key]; });
    spriteSources.lily = (CFG.floral && CFG.floral.lily) || "assets/caricature/white-lily.svg";
    var sprites = {};
    Object.keys(spriteSources).forEach(function (key) {
      var sprite = new Image();
      sprite.decoding = "async";
      sprite.onload = function () { sprites[key] = sprite; };
      sprite.src = spriteSources[key];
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
      var isDog = shape === "dogPippa" || shape === "dogZoey";
      var isLily = shape === "lily";
      var base = isDog ? 13 + Math.random() * 7
        : isLily ? 10.5 + Math.random() * 5.5
        : shape === "confetti" ? 4.5 + Math.random() * 4.5
        : shape === "heart" ? 4 + Math.random() * 4
        : 5 + Math.random() * 6.5;
      return {
        shape: shape,
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -36,
        size: base,
        speedY: isDog || isLily ? 0.2 + Math.random() * 0.34 : 0.22 + Math.random() * 0.5 + (base > 8 ? 0.12 : 0),
        speedX: -0.22 + Math.random() * 0.44,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.006 + Math.random() * 0.011,
        swayAmp: isDog ? 0.45 + Math.random() * 0.65 : isLily ? 0.4 + Math.random() * 0.55 : 0.35 + Math.random() * 0.75,
        rot: isDog ? (Math.random() - 0.5) * 0.55 : isLily ? -0.45 + Math.random() * 0.9 : Math.random() * Math.PI * 2,
        rotSpeed: isDog ? (Math.random() - 0.5) * 0.006 : isLily ? (Math.random() - 0.5) * 0.009 : (Math.random() - 0.5) * (shape === "confetti" ? 0.035 : 0.016),
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
        alpha: isDog || isLily ? 0.86 + Math.random() * 0.12 : 0.5 + Math.random() * 0.38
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
      if (p.shape === "dogPippa" || p.shape === "dogZoey" || p.shape === "lily") {
        var spriteKey = p.shape === "dogPippa" ? "pippa" : p.shape === "dogZoey" ? "zoey" : "lily";
        var sprite = sprites[spriteKey];
        if (sprite) {
          var d = s * (p.shape === "lily" ? 2.95 : 2.25);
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
