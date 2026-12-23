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
  hashtag: "#NotAbadChoiceForKrea",

  /* Background music — local trimmed audio (starts 5s before first verse), no YouTube embed/ads */
  music: {
    enabled: true,
    audioSrc: "assets/audio/this-will-be-everlasting-love.m4a",
    volume: 38
  },

  /* The couple's dogs — Pippa the terrier & Zoey the shih tzu (cute caricatures used in the falling animation) */
  pets: {
    names: "Pippa & Zoey",
    caricatures: {
      pippa: "assets/caricature/pippa.svg",
      zoey: "assets/caricature/zoey.svg"
    }
  },

  /* Wedding party */
  weddingParty: [
    { role: "Father of the Groom", name: "Antonio Bondad" },
    { role: "Mother of the Groom", name: "Filipina Bondad" },
    { role: "Mother of the Bride", name: "Jeannie Pamatmat" },
    { role: "Man of Honor", name: "Van Pamatmat" },
    { role: "Best Woman", name: "Maricar Abad" }
  ],

  /* Ninongs & Ninangs */
  sponsors: [
    ["Marilyn Parinas", "Bill Parinas"],
    ["Alma Alvarez", "Aries Alvarez"],
    ["Belinda de Torres", "Wilfredo de Torres"],
    ["Lorna Concio", "Edgardo Elca", "Filipinas Bonagua"]
  ],

  /* Falling decorative florals */
  floral: {
    lily: "assets/caricature/white-lily.svg"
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
    timeNote: "Gates open 3:00 PM · Ceremony 4:00 PM · Reception 5:00 PM",
    displayShortDate: "Sunday, January 10, 2027",
    gateTime: "3:00 PM",
    ceremonyTime: "4:00 PM",
    receptionTime: "5:00 PM"
  },

  venue: {
    name: "Lemuria Fine Dining",
    eventSpace: "Fleur De Lis at Lemuria",
    gardenName: "The Garden at Lemuria",
    gateName: "Lemuria Fine Dining",
    cardScript: "the celebration",
    gateScript: "gates open",
    ceremonyScript: "ceremony",
    receptionScript: "reception",
    address: "#5 Julieta Circle, Horseshoe Village",
    city: "Quezon City 1112",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Lemuria+Fine+Dining+5+Julieta+Circle+Horseshoe+Village+Quezon+City",
    /* Lemuria house & courtyard at dusk watercolor */
    gateImage: "assets/caricature/lemuria-house.png?v=3",
    gateSrcset: "assets/caricature/lemuria-house-800.webp?v=3 800w, assets/caricature/lemuria-house-928.webp?v=3 928w",
    gateWidth: 928,
    gateHeight: 619,
    gateAlt: "Storybook watercolor painting of the Lemuria house at night: a warm cream two-storey house with terracotta tile roof, glowing lanterns and café table on the left, wooden balcony above a green arched door, patterned staircase rising on the right, tall wooden slat fence draped with lush vines, large leafy tree, black street lamps, potted plants and a stone courtyard.",
    /* Garden ceremony watercolor */
    gardenImage: "assets/caricature/lemuria-garden.png?v=2",
    gardenSrcset: "assets/caricature/lemuria-garden-800.webp?v=2 800w, assets/caricature/lemuria-garden-1200.webp?v=2 1200w",
    gardenWidth: 1200,
    gardenHeight: 805,
    gardenAlt: "Watercolor painting of the Lemuria garden wedding setup: rows of wooden cross-back chairs on a lawn aisle lined with white flowers and glowing glass lanterns, leading to a white floral arch and altar table against an ivy-covered wall, with warm string lights overhead and the veranda roof on the right.",
    /* Fleur De Lis reception watercolor */
    image: "assets/caricature/lemuria.png?v=4",
    imageSrcset: "assets/caricature/lemuria-800.webp?v=4 800w, assets/caricature/lemuria-1200.webp?v=4 1200w",
    imageWidth: 1200,
    imageHeight: 805,
    imageAlt: "Watercolor painting of the Fleur De Lis reception hall at Lemuria: cream-paneled walls, black coffered ceiling with garden greenery, warm lanterns and chandeliers, long tables with white cloths and wooden cross-back chairs, ornate round mirror with lamps, black piano, white sofa, arched alcove with the Paris screen, terracotta tile floor and an indoor tree."
  },

  dressCode: {
    line: "Dress Code",
    value: "Semi-formal · Smart casual",
    note: "Olive green and black for everyone — champagne gold is reserved for our special guests: our ninong, ninang & sponsors.",
    /* Dress code watercolor illustration */
    guide: [
      {
        image: "assets/dress-code/dress-code.png?v=4",
        srcset: "assets/dress-code/dress-code-600.webp?v=4 600w, assets/dress-code/dress-code-928.webp?v=4 928w",
        width: 928,
        height: 1152,
        alt: "Watercolor fashion illustration for the dress code: four painted figures on warm cream paper — a man in an olive green suit holding a glass, a woman in a flowing black dress holding a fan, a man in a champagne gold suit with an olive pocket square, and a woman in a flowing olive green dress holding a glass. The caption notes olive green and black for everyone, champagne gold for ninong, ninang and sponsors.",
        caption: "Olive green & black for everyone · champagne gold is reserved for our ninong, ninang & sponsors."
      }
    ]
  },

  /* A short personal note on the letter */
  message:
    "We are gathering a small circle of the people we love most for an intimate evening of good food, laughter and promises. It would mean the world to us to have you there. (Our furry VIPs Pippa & Zoey are supervising quality control. And yes — gifts are appreciated.)",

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

  /* Gift note + GCash / bank transfer QR (replace placeholder assets/details) */
  gifts: {
    eyebrow: "With love (and a wink)",
    title: "A Little Gift Note",
    message:
      "Your presence is our favourite present — honestly! But if you're the generous type (and we know some of you are lol), a cash gift would be hugely appreciated. Think of it as sponsoring our happily-ever-after... and our first grocery run as newlyweds.",
    qrCaption: "Scan to send your gift via BPI or GCash",
    qrNote: "Transfer fees may apply.",
    qrs: [
      {
        label: "BPI",
        meta: "KKWedding · account ending 589",
        image: "assets/gifts/bpi-qr.jpg",
        width: 1260,
        height: 1494,
        alt: "BPI InstaPay QR code for KKWEDDING account ending 589"
      },
      {
        label: "GCash",
        meta: "Mobile ending 0906 485 ••••",
        image: "assets/gifts/gcash-qr.jpg",
        width: 828,
        height: 1180,
        alt: "GCash InstaPay QR code"
      }
    ]
  },

  /* RSVP backend.
     endpoint: the Google Apps Script Web App URL from apps-script/Code.gs
     (or a Formspree endpoint). Leave empty to use email fallback below.
     rsvpEmail: fallback address that receives RSVPs if no endpoint is set. */
  rsvp: {
    endpoint: "https://script.google.com/macros/s/AKfycbx4TC6VjVVdzQ5vUO2zW_iKeUQw08cW7UV4znpSxXVfR1he-YUmGBxmo59GIc_0E2NDNw/exec",
    rsvpEmail: "",
    requireCode: true, // matches Code.gs REQUIRE_VALID_CODE: guests RSVP via their personal link
    defaultMaxGuests: 1, // open mode (requireCode=false) only; code invites get name + MaxGuests from the Sheet
    useLocalDemo: true
  },

  /* Optional: link guests click to send RSVPs by WhatsApp / email */
  contact: {
    email: "",
    whatsapp: ""
  }
};
