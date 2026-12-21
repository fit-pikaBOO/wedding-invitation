/* ------------------------------------------------------------------
   RSVP — on-site reply tied to a personal invite code
   ------------------------------------------------------------------ */
(function () {
  "use strict";

  var CFG = window.WEDDING_CONFIG || {};
  var RSVP = CFG.rsvp || {};
  var invite = window.WEDDING_INVITE || { name: "", code: "", max: 0 };

  var form = document.getElementById("rsvpForm");
  if (!form) return;

  var nameInput = document.getElementById("guestName");
  var codeInput = document.getElementById("inviteCode");
  var inviteNameInput = document.getElementById("inviteName");
  var headcountField = document.getElementById("headcountField");
  var headcountInput = document.getElementById("headcount");
  var noteInput = document.getElementById("note");
  var errorEl = document.getElementById("formError");
  var submitBtn = document.getElementById("rsvpSubmit");
  var successEl = document.getElementById("rsvpSuccess");
  var successTitle = document.getElementById("successTitle");
  var successText = document.getElementById("successText");
  var editBtn = document.getElementById("editRsvp");
  var minusBtn = document.getElementById("countMinus");
  var plusBtn = document.getElementById("countPlus");
  var headcountHint = document.getElementById("headcountHint");
  var attendingInputs = form.querySelectorAll('input[name="attending"]');

  /* Maximum guests for this invitation: &max=N from the personal link
     (built from the Sheet's MaxGuests column). Backend enforces the same cap. */
  var fallbackMax = parseInt(RSVP.defaultMaxGuests, 10) || 2;
  var maxGuests = parseInt(invite.max, 10);
  if (!maxGuests || maxGuests < 1) maxGuests = fallbackMax;
  maxGuests = Math.min(10, Math.max(1, maxGuests));
  headcountInput.setAttribute("max", String(maxGuests));
  headcountInput.setAttribute("min", "1");

  var STORAGE_KEY = "wedding-rsvp:" + (invite.code || "guest");

  /* ---------- Personal invite prefill ---------- */
  if (invite.code) {
    codeInput.value = invite.code;
  }
  if (invite.name) {
    nameInput.value = invite.name;
    nameInput.readOnly = true;
    inviteNameInput.value = invite.name;
  }

  /* ---------- Require personal link when configured ---------- */
  if (RSVP.requireCode && !invite.code) {
    form.hidden = true;
    var gate = document.getElementById("rsvpGate");
    if (gate) gate.hidden = false;
    return;
  }

  /* ---------- Headcount visibility ---------- */
  function attendingValue() {
    var checked = form.querySelector('input[name="attending"]:checked');
    return checked ? checked.value : "";
  }

  function currentCount() {
    var n = parseInt(headcountInput.value, 10);
    if (isNaN(n) || n < 1) n = 1;
    if (n > maxGuests) n = maxGuests;
    headcountInput.value = String(n);
    return n;
  }

  function updateStepper() {
    var n = currentCount();
    if (minusBtn) minusBtn.disabled = n <= 1;
    if (plusBtn) plusBtn.disabled = n >= maxGuests;
    if (headcountHint) {
      headcountHint.textContent = maxGuests === 1
        ? "This invitation is for 1 guest."
        : "This invitation is for up to " + maxGuests + " guests (including you).";
    }
  }

  function syncHeadcount() {
    var v = attendingValue();
    var show = v === "yes";
    headcountField.hidden = !show;
    headcountField.style.display = show ? "" : "none";
    if (show) updateStepper();
  }

  attendingInputs.forEach(function (input) {
    input.addEventListener("change", syncHeadcount);
  });
  syncHeadcount();

  function clampCount(delta) {
    var n = currentCount() + delta;
    n = Math.min(maxGuests, Math.max(1, n));
    headcountInput.value = String(n);
    updateStepper();
  }
  if (minusBtn) minusBtn.addEventListener("click", function () { clampCount(-1); });
  if (plusBtn) plusBtn.addEventListener("click", function () { clampCount(1); });
  headcountInput.addEventListener("input", updateStepper);
  headcountInput.addEventListener("change", updateStepper);

  /* ---------- Error helper ---------- */
  function showError(msg) {
    if (!errorEl) return;
    if (!msg) {
      errorEl.hidden = true;
      errorEl.textContent = "";
      return;
    }
    errorEl.textContent = msg;
    errorEl.hidden = false;
  }

  /* ---------- Build payload ---------- */
  function collect() {
    var attending = attendingValue();
    return {
      name: (nameInput.value || "").trim(),
      attending: attending,
      headcount: attending === "yes" ? String(Math.min(maxGuests, Math.max(1, parseInt(headcountInput.value, 10) || 1))) : "0",
      note: (noteInput.value || "").trim(),
      code: codeInput.value || "",
      inviteName: inviteNameInput.value || "",
      submittedAt: new Date().toISOString(),
      page: window.location.href
    };
  }

  /* ---------- Success UI ---------- */
  function showSuccess(data) {
    var isYes = data.attending === "yes";
    successTitle.textContent = isYes ? "We can't wait to celebrate with you!" : "Thank you for letting us know";
    var guestCount = Math.max(1, parseInt(data.headcount, 10) || 1);
    successText.textContent = isYes
      ? "Your reply has been received for " + guestCount + (guestCount === 1 ? " guest" : " guests") +
        ". We'll see you at " + ((CFG.venue && CFG.venue.name) || "the celebration") + " on January 10, 2027."
      : "We'll miss you, but we're so grateful you replied. Sending you love from afar.";
    if (!RSVP.endpoint && !RSVP.rsvpEmail) {
      successText.textContent += " (Preview mode: connect your RSVP endpoint in assets/js/config.js to collect replies.)";
    }
    form.hidden = true;
    successEl.hidden = false;
  }

  function showForm() {
    successEl.hidden = true;
    form.hidden = false;
  }

  if (editBtn) {
    editBtn.addEventListener("click", function () {
      showForm();
      submitBtn.disabled = false;
      submitBtn.classList.remove("is-loading");
    });
  }

  /* ---------- Restore previous local reply ---------- */
  try {
    var saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      var prev = JSON.parse(saved);
      if (prev && prev.name) {
        if (!nameInput.readOnly) nameInput.value = prev.name;
        var radio = form.querySelector('input[name="attending"][value="' + prev.attending + '"]');
        if (radio) radio.checked = true;
        if (prev.headcount) headcountInput.value = prev.headcount;
        if (prev.note) noteInput.value = prev.note;
        currentCount();
        syncHeadcount();
      }
    }
  } catch (err) {
    /* storage unavailable — fine */
  }

  /* ---------- Parsley-free validation + submit ---------- */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    showError("");

    var data = collect();
    if (!data.name) {
      showError("Please tell us your name.");
      nameInput.focus();
      return;
    }
    if (!data.attending) {
      showError("Please choose whether you can join us.");
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      /* ignore */
    }

    submitBtn.disabled = true;
    submitBtn.classList.add("is-loading");

    var endpoint = (RSVP.endpoint || "").trim();

    if (endpoint) {
      var body = new URLSearchParams();
      Object.keys(data).forEach(function (k) { body.append(k, data[k]); });

      fetch(endpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: body.toString()
      })
        .then(function () {
          submitBtn.classList.remove("is-loading");
          submitBtn.disabled = false;
          showSuccess(data);
        })
        .catch(function () {
          submitBtn.classList.remove("is-loading");
          submitBtn.disabled = false;
          showError("Something went wrong sending your reply. Please try again or email us.");
        });
      return;
    }

    var email = (RSVP.rsvpEmail || "").trim();
    if (email) {
      var subject = "RSVP from " + data.name + " — " + (data.attending === "yes" ? "Joyfully accepts" : "Regretfully declines");
      var lines = [
        "Name: " + data.name,
        "Attending: " + (data.attending === "yes" ? "Yes" : "No")
      ];
      if (data.attending === "yes") lines.push("Guests: " + data.headcount);
      if (data.note) lines.push("Note: " + data.note);
      if (data.code) lines.push("Invite code: " + data.code);
      lines.push("", "Sent from the wedding invitation site");
      window.location.href =
        "mailto:" + encodeURIComponent(email) +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      window.setTimeout(function () {
        submitBtn.classList.remove("is-loading");
        submitBtn.disabled = false;
        showSuccess(data);
      }, 400);
      return;
    }

    /* Local preview mode: no backend configured yet */
    window.setTimeout(function () {
      submitBtn.classList.remove("is-loading");
      submitBtn.disabled = false;
      showSuccess(data);
    }, 550);
  });
})();
