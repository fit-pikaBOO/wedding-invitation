# Setup — The Letter wedding invitation

A static site (no build step) that lives on GitHub Pages for free.
Everything editable is in `assets/js/config.js`.

## Current event details

- **Couple names:** TBD
- **Date:** Sunday, January 10, 2027 · **5:00 PM**
- **Venue:** Lemuria Fine Dining, #5 Julieta Circle, Horseshoe Village, Quezon City 1112
- **Dress code:** Semi-formal · smart casual; wedding colour **olive green**
  (palette: olive green, wine, champagne gold, dusty lavender — see the site's Dress Code & Palette section)
- **Venue house rules:** no shorts, slippers, tank tops, baseball caps or crew-neck T-shirts

## 1. Fill in the content

Open `assets/js/config.js` and update:

- `couple.a`, `couple.b`, `couple.monogram` (currently TBD)
- `photos` — drop 4–8 images into `assets/photos/` and list them (JPG/PNG/WebP work)
- `rsvpDeadline` (currently TBD)
- optional: `message` wording, `venue.mapUrl`

Placeholder photos are SVGs in `assets/photos/` clearly marked "add your photo".

## 2. RSVP — private Google Sheet (secure setup, ~2 min)

### Prepare the Sheet (private, owned by Jhet)

1. Go to https://sheets.new in the Google account that should own the RSVPs.
   Name it e.g. **Wedding RSVPs** and keep it **private** (no sharing, no link access).
2. Rename the first tab to `Guests`. Row 1 headers, exact spelling:
   `Code | Name | MaxGuests | Status`
3. Add one row per household, e.g.:

   | Code | Name | MaxGuests | Status |
   | --- | --- | --- | --- |
   | `K7M2QX9P` | Maria Santos | 2 | |
   | `R4T8WY3N` | Ana & Ben Reyes | 2 | |

   Use **opaque random codes** (8+ letters/digits, no names or dates). Leave `Status` blank —
   the script fills it with `Accepted` or `Declined`.
4. The script creates a second tab, `RSVPs`, automatically on first reply.

### Add the script

1. In the Sheet: **Extensions → Apps Script**.
2. Delete the placeholder `myFunction` code and paste the entire contents of
   `apps-script/Code.gs`.
3. Save (Ctrl/Cmd + S), name the project e.g. `Wedding RSVP`.
4. Optional: at the top of `Code.gs`, set `NOTIFY_EMAIL` if alerts should go somewhere other
   than the Sheet owner's Gmail. Leave `REQUIRE_VALID_CODE: true` (recommended).

### Deploy the Web App

1. **Deploy → New deployment → gear icon → Web app**.
2. Description: `Wedding RSVP`. **Execute as:** `Me` (Jhet). **Who has access:** `Anyone`.
   (`Anyone` is required so guests can submit without a Google login. The URL is not
   advertised anywhere except the website code, and it only accepts the RSVP form fields.)
3. Click **Deploy** → **Authorize access** → choose the Google account → if Google shows
   "Google hasn't verified this app", click **Advanced → Go to (project name) (unsafe)** —
   it is your own script, so this is expected. Allow the requested permissions
   (Sheets + Gmail send for notifications).
4. Copy the **Web app URL** (ends in `/exec`).
5. Paste it into `assets/js/config.js` → `rsvp.endpoint: "https://script.google.com/macros/s/…/exec"`.

Quick check: open the `/exec` URL in a browser. It should show
"Wedding RSVP endpoint is live." (It exposes no data — GET only returns that text.)

### Mint personal invitation links

1. Create a private CSV `guests.csv` (never commit it): header `name,code`.
   The `name` values must match the `Guests` tab; leave `code` blank to auto-generate strong random codes:

   ```csv
   name,code
   Maria Santos,
   Ana & Ben Reyes,
   ```

2. Run:

   ```bash
   node tools/make-invite-links.mjs guests.csv https://<user>.github.io/<repo>/
   ```

   It prints `name → code → link`. Paste the generated codes into the `Guests` tab.
3. Send each guest their personal link privately (Messenger/WhatsApp/email).
   `/invite/?to=<name>&code=<code>` opens the envelope, greets them by name, locks their name,
   and ties their reply to their code.

**Fallback:** leave `rsvp.endpoint` empty and set `rsvp.rsvpEmail` — the form opens a
prefilled email instead. With neither set, the form runs in local preview mode.

### Security notes (how the RSVP stays safe)

- **No guest PII in the repo or site bundle.** Names, codes and replies live only in the private Sheet.
- **Invite codes validated server-side.** `Code.gs` checks the code against the `Guests` tab;
  invalid/missing codes are rejected while `REQUIRE_VALID_CODE` is `true` (site matches with
  `rsvp.requireCode: true` and shows a "use your personal link" notice to visitors without a code).
- **Headcount capped** at each guest's `MaxGuests`.
- **One reply per code:** a guest editing their answer updates their existing `RSVPs` row, no duplicates.
- **Formula-injection safe:** cell values starting with `= + - @` are prefixed before writing.
- **No data on GET:** `doGet` returns only a static health string.
- **Script lock:** concurrent submissions are serialized.
- **Personal links:** keep codes random and the CSV private; don't post personal links publicly.
- **Notifications** go only to the Sheet owner (or `NOTIFY_EMAIL`).

## 3. Preview locally

```bash
python3 -m http.server 8000
# personal link preview:
# open http://localhost:8000/invite/?to=Guest%20Name&code=DEMO-101
```

## 4. Deploy to GitHub Pages (free) — only after approval

1. Create a public GitHub repo, e.g. `jhet-abad_tmemu/wedding-invitation`.
2. Push this folder to `main`.
3. Repo → Settings → Pages → Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Site appears at `https://<user>.github.io/<repo>/` within a minute or two.
   `.nojekyll` is included so asset folders serve as-is.
5. Optional: Settings → Pages → Custom domain.

No push or publish until Jhet/Steve approve.

## Modularity

- Design direction is Option 1 **The Letter** (envelope + wax seal → unfolds into letter).
- Sections (`hero`, `moments`, `details`, `palette`, `rsvp`) are independent blocks in
  `index.html` and `styles.css`; Option 2 "Our Story" or Option 3 "Emerald Cinema"
  can replace sections without touching the RSVP logic (`assets/js/rsvp.js`).
- `assets/js/config.js` is the single content seam.
