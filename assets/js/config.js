/* ------------------------------------------------------------------
   Wedding invitation — editable content
   Everything a human might want to change lives here (or in SETUP.md).
   Nothing in this file is secret: keep guest names and codes OUT of it.
   ------------------------------------------------------------------ */

window.WEDDING_CONFIG = {
  couple: {
    a: "Kenneth",
    b: "Krea",
    fullNameA: "Ferdinand Kenneth Abad",
    fullNameB: "Janina Krea Pamatmat",
    fullNames: "Ferdinand Kenneth Abad & Janina Krea Pamatmat",
    monogram: "K & K"
  },

  /* Wedding hashtag shown in the footer */
  hashtag: "#AbadAboutYou",

  /* The couple's dogs — Pippa the terrier & Zoey the shih tzu (cute caricatures used in the falling animation) */
  pets: {
    names: "Pippa & Zoey",
    caricatures: {
      pippa: "assets/caricature/pippa.svg",
      zoey: "assets/caricature/zoey.svg"
    }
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
    timeNote: "Event begins at 4:00 PM",
    displayShortDate: "Sunday, January 10, 2027",
    displayShortTime: "4:00 PM"
  },

  venue: {
    name: "Lemuria Fine Dining",
    eventSpace: "Fleur De Lis at Lemuria",
    cardScript: "the celebration",
    address: "#5 Julieta Circle, Horseshoe Village",
    city: "Quezon City 1112",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Lemuria+Fine+Dining+5+Julieta+Circle+Horseshoe+Village+Quezon+City",
    /* Cute storybook caricature shown under the Details cards */
    image: "assets/caricature/lemuria.png?v=2",
    imageSrcset: "assets/caricature/lemuria-800.webp?v=2 800w, assets/caricature/lemuria-1200.webp?v=2 1200w",
    imageWidth: 1200,
    imageHeight: 800,
    imageEyebrow: "Find us at Fleur De Lis · Lemuria",
    imageCaption: "Our reception hall, Fleur De Lis at Lemuria — cream arches, warm lanterns and a ceiling full of garden greenery.",
    imageAlt: "Cute caricature illustration of Fleur De Lis at Lemuria: a cream-paneled hall with a black coffered ceiling full of greenery, warm lanterns and chandelier, two long tables with white tablecloths, an ornate round mirror with lamps, a black piano, a white sofa, an arched alcove with a screen showing Paris, terracotta tile floor, and two little dogs by the front."
  },

  dressCode: {
    line: "Dress Code",
    value: "Semi-formal · Smart casual",
    note: "Our colour is olive green — see the palette below.",
    /* Outfit guide images shown in the Dress Code & Palette section.
       Put images in assets/dress-code/. */
    guide: [
      {
        image: "assets/dress-code/ladies.png?v=3",
        srcset: "assets/dress-code/ladies-400.webp?v=3 400w, assets/dress-code/ladies-800.webp?v=3 800w",
        width: 800,
        height: 1000,
        alt: "Watercolor fashion illustration for the ladies showing three painted figures: one in an olive green wrap midi dress with champagne heels, one in a champagne satin slip dress with gold clutch, and one in a black wide-leg jumpsuit with gold accessories.",
        caption: "Olive green, champagne, or black — midi dresses, jumpsuits, heels & gold accents."
      },
      {
        image: "assets/dress-code/gents.png?v=3",
        srcset: "assets/dress-code/gents-400.webp?v=3 400w, assets/dress-code/gents-800.webp?v=3 800w",
        width: 800,
        height: 1000,
        alt: "Watercolor fashion illustration for the gentlemen showing three painted figures: one in an olive green linen suit with champagne tie, one in a champagne embroidered barong tagalog with black slacks, and one in a black suit with olive tie and champagne pocket square.",
        caption: "Olive linen suits, an embroidered barong, or a black suit lifted with olive & champagne."
      }
    ]
  },

  /* A short personal note on the letter */
  message:
    "We are gathering a small circle of the people we love most for an intimate evening of good food, laughter and promises. It would mean the world to us to have you there. (Our furry VIPs Pippa & Zoey are supervising quality control. And yes — gifts are appreciated, but between us, cash is our love language. Kidding... mostly. 😉)",

  /* RSVP deadline + edit hint shown on the RSVP card */
  rsvpDeadline: "Kindly respond by January 5, 2027",
  rsvpEditNote: "Changed your mind? You can update your reply anytime before January 5, 2027 — just submit this form again.",

  /* Photos: 4–8 items. Put real images in assets/photos/ and list them here.
     Caption is shown on the polaroid. */
  photos: [
    { src: "assets/photos/engagement.jpg", srcset: "assets/photos/engagement-400.webp 400w, assets/photos/engagement-800.webp 800w", width: 800, height: 533, caption: "she said yes" },
    { src: "assets/photos/kiss.jpg", srcset: "assets/photos/kiss-400.webp 400w, assets/photos/kiss-800.webp 800w", width: 800, height: 534, caption: "forever starts here" },
    { src: "assets/photos/beach.jpg", srcset: "assets/photos/beach-400.webp 400w, assets/photos/beach-800.webp 800w", width: 800, height: 600, caption: "our happy place" },
    { src: "assets/photos/mountain.jpg", srcset: "assets/photos/mountain-400.webp 400w, assets/photos/mountain-800.webp 800w", width: 800, height: 600, caption: "little adventures" },
    { src: "assets/photos/waterfall.jpg", srcset: "assets/photos/waterfall-400.webp 400w, assets/photos/waterfall-800.webp 800w", width: 800, height: 1067, caption: "playing dress-up" },
    { src: "assets/photos/costume-street.jpg", srcset: "assets/photos/costume-street-400.webp 400w, assets/photos/costume-street-800.webp 800w", width: 800, height: 1067, caption: "hand in hand" },
    { src: "assets/photos/paint-studio.jpg", srcset: "assets/photos/paint-studio-400.webp 400w, assets/photos/paint-studio-800.webp 800w", width: 800, height: 1067, caption: "sip, paint, laugh" },
    { src: "assets/photos/dogs.jpg", srcset: "assets/photos/dogs-400.webp 400w, assets/photos/dogs-800.webp 800w", width: 800, height: 1067, caption: "our furry VIPs" }
  ],

  /* Attire colour palette: olive green is the wedding colour, paired with
     champagne and black for a polished emerald-and-gold evening. Images are
     in assets/palette/. */
  palette: [
    {
      name: "Olive Green",
      hex: "#6B7A46",
      role: "The wedding colour",
      image: "assets/palette/olive-green.svg",
      tips: "For the ladies: olive dresses or jumpsuits. For the guys: olive linen suits, barong or ties. A grounded green that glows against Lemuria's warm wood, candlelight and garden greenery."
    },
    {
      name: "Champagne",
      hex: "#C8A96A",
      role: "Warm light",
      image: "assets/palette/champagne-gold.svg",
      tips: "For the ladies: champagne satin or chiffon dresses, heels, clutches and jewellery. For the guys: champagne shirts, ties, pocket squares or barong embroidery — it catches the venue's warm lighting beautifully."
    },
    {
      name: "Black",
      hex: "#161715",
      role: "Classic evening",
      image: "assets/palette/black.svg",
      tips: "For the guys: black suits, barong or slacks, lifted with olive or champagne accents. For the ladies: a sleek little black dress or black separates with gold jewellery. Semi-formal · smart casual."
    }
  ],

  /* Gift note + GCash / bank transfer QR (replace placeholder assets/details) */
  gifts: {
    eyebrow: "With love (and a wink)",
    title: "A Little Gift Note",
    message:
      "Your presence is our favourite present — honestly! But if you're the generous type (and we know some of you lol), a cash gift would be hugely appreciated. Think of it as sponsoring our happily-ever-after... and our first grocery run as newlyweds.",
    qrImage: "assets/gifts/qr-placeholder.svg",
    qrCaption: "Scan to send via GCash or bank transfer",
    qrNote: "QR code placeholder — replace with your GCash / bank QR image and account details.",
    accounts: [
      { label: "GCash", value: "TBD — number / account name" },
      { label: "Bank Transfer", value: "TBD — bank / account name / account number" }
    ]
  },

  /* RSVP backend.
     endpoint: the Google Apps Script Web App URL from apps-script/Code.gs
     (or a Formspree endpoint). Leave empty to use email fallback below.
     rsvpEmail: fallback address that receives RSVPs if no endpoint is set. */
  rsvp: {
    endpoint: "https://script.google.com/macros/s/AKfycbzfojmRS3IwuT8td4GqEL9g3J17FAv053hyh1wMbDjAb5Ld924EFvw8K2Qu4eGrH7ok9g/exec",
    rsvpEmail: "",
    requireCode: true, // matches Code.gs REQUIRE_VALID_CODE: guests RSVP via their personal link
    defaultMaxGuests: 2, // fallback cap if a personal link has no &max=N (Code.gs still enforces the Sheet MaxGuests)
    useLocalDemo: true
  },

  /* Optional: link guests click to send RSVPs by WhatsApp / email */
  contact: {
    email: "",
    whatsapp: ""
  }
};
