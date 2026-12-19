# Setup — The Letter wedding invitation

A static site (no build step) that lives on GitHub Pages for free.
Everything editable is in `assets/js/config.js`.

## 1. Fill in the content

Open `assets/js/config.js` and update:

- `couple.a`, `couple.b`, `couple.monogram`
- `date` (ISO timestamp drives the countdown; display strings drive the letter)
- `venue` (name, address, city; optional `mapUrl` shows an "Open in maps" link)
- `dressCode`, `message`, `rsvpDeadline`
- `photos` — drop 4–8 images into `assets/photos/` and list them (JPG/PNG/WebP work)

Placeholder images are SVGs in `assets/photos/photo-1..4.svg` — replace or remove them.

## 2. RSVP — private Google Sheet (recommended)

1. Create a **private** Google Sheet in your Google account (do not share it).
2. Add a tab named `Guests` with header row: `Code | Name | MaxGuests | Status`.
   Add one row per household: e.g. `WED-101 | Maria Santos | 2 |`.
3. Extensions → Apps Script → paste the contents of `apps-script/Code.gs`.
4. Deploy → New deployment → Web app:
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Deploy, authorize, copy the `.../exec` URL.
5. Paste that URL into `config.rsvp.endpoint`.
6. Optional: set `NOTIFY_EMAIL` at the top of `Code.gs` if you want RSVP alerts
   sent somewhere other than the sheet owner's Gmail.

Each RSVP appends to the `RSVPs` sheet, updates the guest's `Status`, and emails you.
The reply stays tied to the guest's personal code — random visitors cannot submit
for someone else when links are personal.

### Fallback: email RSVP

Leave `rsvp.endpoint` empty and set `rsvp.rsvpEmail` — the form opens a prefilled
email to that address. With neither set, the form runs in local preview mode.

## 3. Personal invitation links

Add each guest to `Guests` (or a private CSV `name,code`) and generate links:

```bash
node tools/make-invite-links.mjs guests.csv https://<user>.github.io/<repo>/
```

Share links in private chats / WhatsApp / email. The link opens the envelope,
greets the guest by name, and locks their RSVP to their code.
The link form `/invite/?to=...&code=...` redirects to the site with the query intact.

**Privacy:** keep the CSV, the links and the Sheet out of this repo. The site
ships with no guest names, codes or contacts.

## 4. Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/?to=Maria%20Santos&code=WED-101
```

## 5. Deploy to GitHub Pages (free)

1. Create a public GitHub repo, e.g. `jhet-abad_tmemu/wedding-invitation`.
2. Push this folder to `main`.
3. Repo → Settings → Pages → Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Site appears at `https://<user>.github.io/<repo>/` within a minute or two.
   `.nojekyll` is included so asset folders serve as-is.
5. Add a custom domain later via Settings → Pages → Custom domain if you want one.

## Modularity

- Design direction is Option 1 **The Letter** (envelope + wax seal → unfolds into letter).
- All sections (`hero`, `moments`, `details`, `rsvp`) are independent blocks in `index.html`
  and `styles.css`; Option 2 "Our Story" (storybook scroll) or Option 3 "Emerald Cinema"
  can replace sections without touching the RSVP logic (`assets/js/rsvp.js`).
- `assets/js/config.js` is the single content seam.
