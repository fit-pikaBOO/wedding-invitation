/* ------------------------------------------------------------------
   Wedding invitation — editable content
   Everything a human might want to change lives here (or in SETUP.md).
   Nothing in this file is secret: keep guest names and codes OUT of it.
   ------------------------------------------------------------------ */

window.WEDDING_CONFIG = {
  couple: {
    a: "Jhet",
    b: "Partner",
    monogram: "J & P"
  },

  /* Shown on the envelope and at the top of the letter */
  invitationLine: "Together with their families",
  requestLine: "request the pleasure of your company",
  celebrationLine: "at the celebration of their marriage",

  /* ISO date + time (24h). Used for the date text and the countdown. */
  date: {
    iso: "2027-01-10T16:00:00+08:00",
    displayDate: "Sunday, the Tenth of January",
    displayYear: "Two Thousand Twenty-Seven",
    displayTime: "Four o'clock in the afternoon",
    timeNote: "Ceremony at 4:00 PM · Please arrive by 3:30 PM"
  },

  venue: {
    name: "Lemuria Fine Dining",
    address: "Address to be announced",
    city: "Metro Manila",
    mapUrl: ""
  },

  dressCode: {
    line: "Dress Code",
    value: "Garden formal — soft tones welcome",
    note: "Venue is indoors and air-conditioned."
  },

  /* A short personal note on the letter */
  message:
    "We are gathering a small circle of the people we love most for an intimate evening of good food, laughter and promises. It would mean the world to us to have you there.",

  /* RSVP deadline text shown on the RSVP card */
  rsvpDeadline: "Kindly respond by December 20, 2026",

  /* Photos: 4–8 items. Put real images in assets/photos/ and list them here.
     Caption is shown on the polaroid. */
  photos: [
    { src: "assets/photos/photo-1.svg", caption: "where it began" },
    { src: "assets/photos/photo-2.svg", caption: "our little adventures" },
    { src: "assets/photos/photo-3.svg", caption: "the proposal" },
    { src: "assets/photos/photo-4.svg", caption: "soon: forever" }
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
