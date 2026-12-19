/**
 * Wedding RSVP — Google Apps Script backend
 * ------------------------------------------------------------------
 * Bound to a PRIVATE Google Sheet owned by the couple.
 * No guest names or codes ever live in the public website repo.
 *
 * Sheet tabs:
 *   Guests  — columns: Code | Name | MaxGuests | Status
 *             (Status is updated to "Accepted"/"Declined" on reply)
 *   RSVPs   — appended log: Timestamp | Name | Attending | Headcount | Note | Code | InviteName | Page
 *
 * Deploy: see SETUP.md. Paste the /exec Web App URL into
 * assets/js/config.js -> rsvp.endpoint
 */

var NOTIFY_EMAIL = ""; // leave blank to email the sheet owner automatically
var GUESTS_SHEET = "Guests";
var RSVPS_SHEET = "RSVPs";

function doGet() {
  return ContentService.createTextOutput("Wedding RSVP endpoint is live.");
}

function doPost(e) {
  try {
    var p = (e && e.parameter) || {};
    var name = clean(p.name);
    var attending = clean(p.attending).toLowerCase() === "yes" ? "Accepted" : "Declined";
    var headcount = parseInt(p.headcount, 10) || 0;
    var note = clean(p.note).slice(0, 500);
    var code = clean(p.code).toUpperCase();
    var inviteName = clean(p.inviteName);
    var page = clean(p.page).slice(0, 300);

    if (!name) {
      return ContentService.createTextOutput("Missing name").setMimeType(ContentService.MimeType.TEXT);
    }
    if (attending === "Accepted" && (headcount < 1 || headcount > 10)) {
      headcount = 1;
    }
    if (attending === "Declined") headcount = 0;

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var guests = ss.getSheetByName(GUESTS_SHEET);
    var log = ss.getSheetByName(RSVPS_SHEET);
    if (!log) {
      log = ss.insertSheet(RSVPS_SHEET);
      log.appendRow(["Timestamp", "Name", "Attending", "Headcount", "Note", "Code", "InviteName", "Page"]);
    }

    var validGuest = false;
    var guestRow = 0;
    var guestName = inviteName || name;

    if (guests) {
      var rows = guests.getDataRange().getValues();
      for (var i = 1; i < rows.length; i++) {
        var rowCode = String(rows[i][0] || "").trim().toUpperCase();
        if (code && rowCode === code) {
          validGuest = true;
          guestRow = i + 1;
          guestName = String(rows[i][1] || inviteName || name).trim();
          break;
        }
      }
    }

    var now = new Date();
    log.appendRow([now, guestName, attending, headcount, note, code, inviteName, page]);

    if (guests && guestRow) {
      guests.getRange(guestRow, 4).setValue(attending);
    }

    var notify = NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
    if (notify) {
      var subject = "RSVP: " + guestName + " — " + attending +
        (attending === "Accepted" ? " (" + headcount + ")" : "");
      var body =
        "Name: " + guestName + "\n" +
        "Reply: " + attending + "\n" +
        (attending === "Accepted" ? "Guests: " + headcount + "\n" : "") +
        (note ? "Note: " + note + "\n" : "") +
        (code ? "Invite code: " + code + (validGuest ? " (verified)" : " (not found in Guests sheet)") + "\n" : "") +
        "Received: " + now + "\n";
      MailApp.sendEmail(notify, subject, body);
    }

    return ContentService.createTextOutput("OK").setMimeType(ContentService.MimeType.TEXT);
  } catch (err) {
    return ContentService.createTextOutput("ERROR: " + err).setMimeType(ContentService.MimeType.TEXT);
  }
}

function clean(value) {
  return String(value == null ? "" : value).trim();
}
