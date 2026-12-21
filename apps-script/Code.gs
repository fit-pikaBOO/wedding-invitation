/**
 * Wedding RSVP — Google Apps Script backend (private Google Sheet)
 * ------------------------------------------------------------------
 * Security model:
 * - The guest list and RSVPs live ONLY in this private Sheet. Nothing is
 *   published to the website repo.
 * - The web app endpoint accepts RSVP fields only; doGet exposes either a static
 *   health string or a single guest's name + MaxGuests for an exact valid code
 *   (the secret in the personal link). It never lists guests or RSVP data.
 * - Invite codes are checked against the Guests sheet. By default a reply
 *   without a valid invite code is rejected (REQUIRE_VALID_CODE = true).
 * - Headcount is fixed to the guest's MaxGuests value from the Guests sheet;
 *   any client-submitted headcount is ignored for verified invite codes.
 * - One reply per invite code: a guest can edit their answer; it updates
 *   their existing row instead of creating duplicates.
 * - Script lock prevents race conditions on concurrent submissions.
 * - Cell values are sanitized against spreadsheet formula injection.
 * - Only the Sheet owner (or NOTIFY_EMAIL) receives the notification email.
 *
 * Sheet tabs:
 *   Guests — header: Code | Name | MaxGuests | Status
 *   RSVPs  — created automatically if missing
 */

var SETTINGS = {
  REQUIRE_VALID_CODE: true, // set false only if you want open RSVP links without personal codes
  NOTIFY_EMAIL: "",         // blank = email the Sheet owner (Session.getEffectiveUser())
  GUESTS_SHEET: "Guests",
  RSVPS_SHEET: "RSVPs",
  MAX_NOTE_LENGTH: 500,
  MAX_HEADCOUNT: 10
};

function doGet(e) {
  var p = (e && e.parameter) || {};
  var lookup = clean(p.lookup || p.code).toUpperCase().slice(0, 64);
  if (lookup) {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var guests = ss.getSheetByName(SETTINGS.GUESTS_SHEET);
    var guest = findGuest(guests, lookup);
    if (!guest) return json({ ok: false, error: "invalid_code" });
    return json({ ok: true, name: guest.name, maxGuests: guest.maxGuests });
  }
  return ContentService.createTextOutput("Wedding RSVP endpoint is live.")
    .setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);

    var p = (e && e.parameter) || {};
    var name = clean(p.name).slice(0, 80);
    var attendingRaw = clean(p.attending).toLowerCase();
    var attending = attendingRaw === "yes" ? "Accepted" : attendingRaw === "no" ? "Declined" : "";
    var note = clean(p.note).slice(0, SETTINGS.MAX_NOTE_LENGTH);
    var code = clean(p.code).toUpperCase().slice(0, 64);
    var inviteName = clean(p.inviteName).slice(0, 80);
    var page = clean(p.page).slice(0, 300);

    if (!name || !attending) {
      return text("Missing name or reply");
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var guests = ss.getSheetByName(SETTINGS.GUESTS_SHEET);
    var log = ss.getSheetByName(SETTINGS.RSVPS_SHEET);
    if (!log) {
      log = ss.insertSheet(SETTINGS.RSVPS_SHEET);
      log.appendRow(["Timestamp", "Name", "Attending", "Headcount", "Note", "Code", "InviteName", "Verified"]);
    }

    var guest = findGuest(guests, code);
    var verified = !!guest;

    if (SETTINGS.REQUIRE_VALID_CODE && !verified) {
      return text("Invalid or missing invitation code");
    }

    var guestName = verified ? guest.name : (inviteName || name);

    var headcount = parseInt(p.headcount, 10) || 0;
    if (attending === "Declined") {
      headcount = 0;
    } else if (verified) {
      // Seat count is managed only in the Google Sheet MaxGuests column.
      // Ignore any client-submitted headcount for a verified invite code.
      headcount = guest.maxGuests;
    } else {
      // Open mode only (REQUIRE_VALID_CODE=false): keep any claimed count in range.
      if (headcount < 1) headcount = 1;
      if (headcount > SETTINGS.MAX_HEADCOUNT) headcount = SETTINGS.MAX_HEADCOUNT;
    }

    // One reply per invite code: update the existing row when the guest edits.
    var updated = false;
    var existingRow = verified ? findRsvpRow(log, code) : 0;
    var row = [
      new Date(),
      sanitizeCell(guestName),
      attending,
      headcount,
      sanitizeCell(note),
      sanitizeCell(code),
      sanitizeCell(inviteName),
      verified ? "Yes" : "No"
    ];
    if (existingRow) {
      log.getRange(existingRow, 1, 1, row.length).setValues([row]);
      updated = true;
    } else {
      log.appendRow(row);
    }

    // A blank code (open mode) never updates a guest row.
    if (verified && guest.row) {
      guests.getRange(guest.row, 4).setValue(attending);
    }

    var notify = SETTINGS.NOTIFY_EMAIL || getOwnerEmail();
    if (notify) {
      var subject = "RSVP: " + guestName + " — " + attending +
        (attending === "Accepted" ? " (" + headcount + ")" : "") +
        (updated ? " [updated]" : "");
      var body =
        "Name: " + guestName + "\n" +
        "Reply: " + attending + "\n" +
        (attending === "Accepted" ? "Guests: " + headcount + "\n" : "") +
        (note ? "Note: " + note + "\n" : "") +
        (code ? "Invite code: " + code + " (" + (verified ? "verified" : "unverified") + ")\n" : "") +
        "Received: " + new Date() + "\n";
      try {
        MailApp.sendEmail(notify, subject, body);
      } catch (mailErr) {
        // Never lose the RSVP because email quota or permissions failed.
      }
    }

    return text("OK");
  } catch (err) {
    return text("ERROR");
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}

function findGuest(sheet, code) {
  if (!sheet || !code) return null;
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    var rowCode = String(rows[i][0] || "").trim().toUpperCase();
    if (rowCode && rowCode === code) {
      var maxGuests = parseInt(rows[i][2], 10);
      if (!(maxGuests >= 1)) maxGuests = 1;
      if (maxGuests > SETTINGS.MAX_HEADCOUNT) maxGuests = SETTINGS.MAX_HEADCOUNT;
      return {
        row: i + 1,
        name: String(rows[i][1] || "").trim(),
        maxGuests: maxGuests
      };
    }
  }
  return null;
}

function findRsvpRow(sheet, code) {
  if (!sheet || !code) return 0;
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    var rowCode = String(rows[i][5] || "").trim().toUpperCase();
    if (rowCode && rowCode === code) return i + 1;
  }
  return 0;
}

function getOwnerEmail() {
  try {
    return Session.getEffectiveUser().getEmail();
  } catch (err) {
    return "";
  }
}

function sanitizeCell(value) {
  var s = String(value == null ? "" : value);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function clean(value) {
  return String(value == null ? "" : value).trim();
}

function text(value) {
  return ContentService.createTextOutput(value).setMimeType(ContentService.MimeType.TEXT);
}

function json(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
