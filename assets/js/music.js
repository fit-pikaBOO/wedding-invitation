/* ------------------------------------------------------------------
   Background music — local trimmed audio file (no YouTube embed/ads).
   The file already starts ~5s before the first verse, so playback
   begins immediately when the invitation envelope is opened.
   ------------------------------------------------------------------ */
(function () {
  "use strict";

  var CFG = window.WEDDING_CONFIG || {};
  var MUSIC = CFG.music || {};
  if (MUSIC.enabled === false) return;

  var audio = document.getElementById("bgMusic");
  var toggle = document.getElementById("musicToggle");
  if (!audio) return;

  if (MUSIC.audioSrc && audio.getAttribute("src") !== MUSIC.audioSrc) {
    audio.src = MUSIC.audioSrc;
  }
  audio.loop = true;

  var rawVol = parseFloat(MUSIC.volume);
  if (!(rawVol >= 0)) rawVol = 38;
  var volume = rawVol > 1 ? rawVol / 100 : rawVol;
  audio.volume = Math.max(0, Math.min(1, volume));

  var muted = false;
  try {
    muted = window.localStorage.getItem("wedding-music-muted") === "1";
  } catch (e) { /* ignore */ }

  var failed = false;
  var errorCode = null;

  function saveMuted() {
    try {
      window.localStorage.setItem("wedding-music-muted", muted ? "1" : "0");
    } catch (e) { /* ignore */ }
  }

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

  function markPlaying(on) {
    if (toggle) toggle.classList.toggle("is-playing", !!on);
  }

  function playAudio() {
    if (muted || failed) return;
    try {
      var p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(function () { markPlaying(true); })
          .catch(function () { markPlaying(false); });
      } else {
        markPlaying(true);
      }
    } catch (e) {
      markPlaying(false);
    }
  }

  function onAudioError() {
    failed = true;
    errorCode = audio.error ? audio.error.code : "load";
    markPlaying(false);
    if (toggle) toggle.hidden = true;
  }

  function onOpen() {
    showToggle();
    playAudio();
  }

  audio.addEventListener("error", onAudioError);
  audio.addEventListener("playing", function () { markPlaying(true); });
  audio.addEventListener("pause", function () { markPlaying(false); });

  document.addEventListener("wedding:open", onOpen);

  // Covers the rare case where the envelope was opened before this script parsed.
  if (document.body && (document.body.classList.contains("is-opening") || document.body.classList.contains("is-open"))) {
    onOpen();
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      if (audio.paused) {
        // Start or resume (also retries if the first play attempt was blocked).
        muted = false;
        saveMuted();
        updateToggle();
        playAudio();
      } else {
        // Pause and remember the muted preference.
        muted = true;
        saveMuted();
        updateToggle();
        try { audio.pause(); } catch (e) { /* ignore */ }
        markPlaying(false);
      }
    });
  }

  window.WEDDING_MUSIC = {
    isMuted: function () { return muted; },
    isPaused: function () { return audio.paused; },
    getState: function () { return audio.paused ? "paused" : "playing"; },
    getCurrentTime: function () { return audio.currentTime; },
    getDuration: function () { return audio.duration || 0; },
    getError: function () { return errorCode; }
  };
})();
