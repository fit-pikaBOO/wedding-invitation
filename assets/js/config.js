/* ------------------------------------------------------------------
   Wedding invitation — editable content
   Everything a human might want to change lives here (or in SETUP.md).
   Nothing in this file is secret: keep guest names and codes OUT of it.
   ------------------------------------------------------------------ */

window.WEDDING_CONFIG = {
  couple: {
    a: "Partner One", // TBD — replace with real name
    b: "Partner Two", // TBD — replace with real name
    monogram: "TBD" // TBD — e.g. "J & P"
  },

  /* Shown on the envelope and at the top of the letter */
  invitationLine: "Together with their families",
  requestLine: "request the pleasure of your company",
  celebrationLine: "at the celebration of their marriage",

  /* ISO date + time (24h). Used for the date text and the countdown. */
  date: {
    iso: "2027-01-10T17:00:00+08:00",
    displayDate: "Sunday, the Tenth of January",
    displayYear: "Two Thousand Twenty-Seven",
    displayTime: "Five o'clock in the evening",
    timeNote: "Event begins at 5:00 PM"
  },

  venue: {
    name: "Lemuria Fine Dining",
    address: "#5 Julieta Circle, Horseshoe Village",
    city: "Quezon City 1112",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Lemuria+Fine+Dining+5+Julieta+Circle+Horseshoe+Village+Quezon+City"
  },

  dressCode: {
    line: "Dress Code",
    value: "Semi-formal · Smart casual",
    note: "Our colour is olive green — see the palette below."
  },

  /* A short personal note on the letter */
  message:
    "We are gathering a small circle of the people we love most for an intimate evening of good food, laughter and promises. It would mean the world to us to have you there.",

  /* RSVP deadline text shown on the RSVP card */
  rsvpDeadline: "Kindly respond by [RSVP deadline TBD]",

  /* Photos: 4–8 items. Put real images in assets/photos/ and list them here.
     Caption is shown on the polaroid. */
  photos: [
    { src: "assets/photos/photo-1.svg", caption: "photo 1 — add yours" },
    { src: "assets/photos/photo-2.svg", caption: "photo 2 — add yours" },
    { src: "assets/photos/photo-3.svg", caption: "photo 3 — add yours" },
    { src: "assets/photos/photo-4.svg", caption: "photo 4 — add yours" }
  ],

  /* Attire colour palette: olive green is the wedding colour, plus three
     hues chosen to suit Lemuria's French-Mediterranean, warm-wood and
     garden setting. Images are in assets/palette/. */
  palette: [
    {
      name: "Olive Green",
      hex: "#6B7A46",
      role: "The wedding colour",
      image: "assets/palette/olive-green.svg",
      tips: "Wear it as a dress, linen suit or barong, tie, shawl or shirt — a grounded green that glows against the venue's warm wood, candlelight and garden greenery."
    },
    {
      name: "Wine",
      hex: "#6E2A33",
      role: "Evening depth",
      image: "assets/palette/wine.svg",
      tips: "A rich burgundy for midi or maxi dresses, suits, barong accents, a pocket square or lip colour. It echoes the wine cellar and balances olive beautifully."
    },
    {
      name: "Champagne Gold",
      hex: "#C8A96A",
      role: "Warm light",
      image: "assets/palette/champagne-gold.svg",
      tips: "Best as a satin dress, barong embroidery, or accessories — shoes, clutch, jewellery, tie. It mirrors the glass ceiling and warm lighting without competing with olive."
    },
    {
      name: "Dusty Lavender",
      hex: "#A697B5",
      role: "Provence softness",
      image: "assets/palette/dusty-lavender.svg",
      tips: "A soft nod to the Lavender Room's Provence inspiration: a flowing dress, button-down, tie or floral detail. Pairs gently with olive and smart-casual linens."
    }
  ],

  /* RSVP backend.
     endpoint: the Google Apps Script Web App URL from apps-script/Code.gs
     (or a Formspree endpoint). Leave empty to use email fallback below.
     rsvpEmail: fallback address that receives RSVPs if no endpoint is set. */
  rsvp: {
    endpoint: "",
    rsvpEmail: "",
    requireCode: true, // matches Code.gs REQUIRE_VALID_CODE: guests RSVP via their personal link
    useLocalDemo: true
  },

  /* Optional: link guests click to send RSVPs by WhatsApp / email */
  contact: {
    email: "",
    whatsapp: ""
  }
};
