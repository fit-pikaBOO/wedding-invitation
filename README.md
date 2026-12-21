# Wedding Invitation Website — project brief (HVI-70)

Human: Jhet. Agent: Ivy (web designer/builder).

## The ask
A cute, animated, letter-style wedding invitation website for an intimate wedding:
- Couple photos
- Guest list
- Venue: Lemuria Fine Dining (address/time/dress code TBD)
- Date: **January 10, 2027**
- Free hosting on **GitHub Pages**
- RSVP directly on the site (human: "directly in the app or if there is better way just surprise me")

## Design direction
Human was shown 3 options and said "I am good with this; I will provide info after."
Default build direction = **Option 1 "The Letter"** (envelope + wax seal opens, letter unfolds,
photo strip, invitation text, cream / sage / soft gold, gentle petal motion, RSVP at bottom).
Keep the code modular so Option 2 (Our Story storybook) or Option 3 (Emerald Cinema) can be
swapped or blended when Jhet picks explicitly.

## Planned RSVP (surprise!)
- On-site RSVP form (names, attending / regrets, headcount, note) styled as part of the letter.
- Personal invite links: `/invite/?code=<code>` → the site looks up the guest name and
  MaxGuests from the private Google Sheet by code, greets them by name, and ties their RSVP to their row.
  Guest name and seat cap are never read from editable URL params.
- Storage without a server: Google Apps Script Web App bound to a **private** Google Sheet
  (owned by Jhet's Google account) + email notification to Jhet on each RSVP; no-cors POST
  from the static site. Fallback: Formspree / Google Form endpoint if Jhet prefers zero setup.
- Guest list never shipped in the public repo or public site bundle.

## Pending inputs from human
- Couple names as displayed
- 4–8 photos (couple, engagement, venue)
- Guest list (names + codes; contacts if email/WhatsApp RSVP confirmations wanted)
- Venue address, start time, dress code, notes for guests
- RSVP contact / Google account for the Sheet (or Formspree choice)
- GitHub account for deployment

## Constraints
- GitHub Pages free = public repo; no secrets, no guest PII in the repo.
- Deployment only after human approves the final look and provides a repo/account.
