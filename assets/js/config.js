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
    iso: "2027-01-10T00:00:00+08:00",
    displayDate: "Sunday, the Tenth of January",
    displayYear: "Two Thousand Twenty-Seven",
    displayTime: "Time to be announced", // TBD
    timeNote: "Ceremony time to be announced" // TBD
  },

  venue: {
    name: "Lemuria Fine Dining",
    address: "Address TBD", // TBD
    city: "", // TBD
    mapUrl: "" // optional Google Maps link
  },

  dressCode: {
    line: "Dress Code",
    value: "Dress code TBD", // TBD
    note: "Details will be shared soon."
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

  /* RSVP backend.
     endpoint: the Google Apps Script Web App URL from apps-script/Code.gs
     (or a Formspree endpoint). Leave empty to use email fallback below.
     rsvpEmail: fallback address that receives RSVPs if no endpoint is set. */
  rsvp: {
    endpoint: "",
    rsvpEmail: "",
    useLocalDemo: true
  },

  /* Optional: link guests click to send RSVPs by WhatsApp / email */
  contact: {
    email: "",
    whatsapp: ""
  }
};
