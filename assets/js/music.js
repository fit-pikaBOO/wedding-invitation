/* ------------------------------------------------------------------
   Background music — official YouTube audio starts at the verse
   (5 seconds before first line ~0:31.8), loops, with mute toggle.
   ------------------------------------------------------------------ */
(function () {
  "use strict";

  var CFG = window.WEDDING_CONFIG || {};
  var MUSIC = CFG.music || {};
  if (!MUSIC.enabled || !MUSIC.youtubeId) return;

  var toggle = document.getElementById("musicToggle");
  var player = null;
  var ready = false;
  var started = false;
  var wantPlay = false;
  var failed = false;
  var errorCode = null;
  var startAt = Math.max(0, parseFloat(MUSIC.startAt) || 0);
  var volume = Math.max(0, Math.min(100, parseInt(MUSIC.volume, 10) || 38));
  var muted = false;
  try {
    muted = window.localStorage.getItem("wedding-music-muted") === "1";
  } catch (e) { /* ignore */ }

  function updateToggle() {
    if (!toggle) return;
    toggle.classList.toggle("is-muted", muted);
    toggle.setAttribute("aria-pressed", muted ? "true" : "false");
    toggle.setAttribute("aria-label", muted ? "Unmute background music" : "Mute background music");
    toggle.title = muted ? "Unmute music" : "Mute music";
  }

  function showToggle() {
    if (!toggle || failed) return;
    toggle.hidden = false;
    updateToggle();
  }

  function startPlayback() {
    wantPlay = true;
    if (muted || failed) return;
    if (!ready || !player || typeof player.playVideo !== "function") return;
    try {
      if (typeof player.unMute === "function") player.unMute();
      player.setVolume(volume);
      if (!started) {
        player.seekTo(startAt, true);
      }
      player.playVideo();
      started = true;
    } catch (e) { /* ignore */ }
  }

  function onReady() {
    ready = true;
    try { player.setVolume(volume); } catch (e) {}
    try { player.seekTo(startAt, true); } catch (e) {}
    if (wantPlay && !muted) startPlayback();
  }

  function onStateChange(ev) {
    if (!ev || typeof YT === "undefined") return;
    if (ev.data === YT.PlayerState.ENDED) {
      try {
        player.seekTo(startAt, true);
        player.playVideo();
      } catch (e) {}
    }
    if (toggle) {
      toggle.classList.toggle("is-playing", ev.data === YT.PlayerState.PLAYING);
    }
  }

  function onError(ev) {
    failed = true;
    errorCode = ev && ev.data != null ? ev.data : "load";
    if (toggle) toggle.hidden = true;
  }

  window.onYouTubeIframeAPIReady = function () {
    try {
      player = new YT.Player("bgMusic", {
        height: "1",
        width: "1",
        videoId: MUSIC.youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          start: Math.floor(startAt),
          origin: window.location.origin
        },
        events: {
          onReady: onReady,
          onStateChange: onStateChange,
          onError: onError
        }
      });
    } catch (e) {
      onError();
    }
  };

  var tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  tag.async = true;
  tag.onerror = onError;
  document.head.appendChild(tag);

  function onOpen() {
    showToggle();
    startPlayback();
  }

  document.addEventListener("wedding:open", onOpen);

  // Covers the rare case where the envelope was opened before this script parsed.
  if (document.body && (document.body.classList.contains("is-opening") || document.body.classList.contains("is-open"))) {
    onOpen();
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      muted = !muted;
      try {
        window.localStorage.setItem("wedding-music-muted", muted ? "1" : "0");
      } catch (e) { /* ignore */ }
      updateToggle();
      if (muted) {
        if (ready && player && typeof player.pauseVideo === "function") {
          try { player.pauseVideo(); } catch (e) {}
        }
        if (toggle) toggle.classList.remove("is-playing");
      } else {
        startPlayback();
      }
    });
  }

  window.WEDDING_MUSIC = {
    isMuted: function () { return muted; },
    getError: function () { return errorCode; },
    getState: function () {
      return player && typeof player.getPlayerState === "function" ? player.getPlayerState() : null;
    }
  };
})();
