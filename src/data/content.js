// All text on the page lives here, so content changes never touch component code.
// The wording matches dev.snapzo.in exactly.

export const startingPrice = "₹1,999";

// `id` is the category id used by the booking page (/book?category=<id>).
// `slug` names the optimised photo files in public/images/shoots/ (see scripts/optimize-images.mjs).
export const shoots = [
  { id: 1, slug: "event", name: "Event" },
  { id: 2, slug: "product", name: "Product" },
  { id: 4, slug: "food", name: "Food" },
  { id: 5, slug: "real-estate", name: "Real Estate" },
  { id: 6, slug: "portrait", name: "Portrait" },
  { id: 11, slug: "proposal", name: "Proposal" },
  { id: 15, slug: "maternity", name: "Maternity" },
  { id: 16, slug: "kids", name: "Kids" },
  { id: 21, slug: "pre-wedding", name: "Pre Wedding" },
];

// The hero photo mosaic: three columns of two photos, a spread of shoot types.
export const heroColumns = [
  ["event", "food"],
  ["portrait", "real-estate"],
  ["product", "maternity"],
];

export const steps = [
  { icon: "calendar", title: "Book", text: "Choose the shoot type, the date, the start time and the place." },
  { icon: "userCheck", title: "Get matched", text: "We ask the nearest free photographers one by one. The first to accept is yours." },
  { icon: "camera", title: "Shoot", text: "Share your start PIN with the photographer when they arrive. The clock starts then." },
  { icon: "wallet", title: "Pay and get photos", text: "Pay for the time you used. Your photographer then shares your photos." },
];

export const pricingNote =
  "The price covers the first hour. Extra time and travel are billed by the minute and the kilometre, and you see the full bill before you pay. No advance payment.";

export const testimonials = [
  { name: "Peyush Bansal", text: "We used Snapzo for a birthday photoshoot, and it was fantastic. The photographer arrived early, and the pictures turned out fabulous. Booking a photographer in just 30 seconds was incredible. Best of luck, Snapzo!" },
  { name: "Gurvisha Ahuja", text: "Snapzo was the perfect choice for our engagement party. The photographer's ability to capture candid moments and the love in the air was exceptional. We're thrilled with the photos!" },
  { name: "Mansha mathur", text: "We couldn't have asked for a better photographer for our Roka ceremony. Snapzo's attention to detail and ability to capture the significance of the event was remarkable. These photos will be cherished forever" },
  { name: "Ayush kapuria", text: "Our family reunion was a joyous occasion, and Snapzo's photographer ensured every smile and hug was captured beautifully. These photos are now a cherished part of our family history" },
  { name: "Rishika sehgal", text: "I recently had the pleasure of experiencing a truly magical maternity photoshoot with the snapzo team, and I cannot express how thrilled I am with the results. From start to finish, the entire process was an absolute delight!" },
  { name: "Sahil Gulleria", text: "Our baby shower was made even more special by Snapzo. The photographer was sensitive to the occasion and caught all the heartfelt moments. These pictures will be treasured as we await the arrival of our little one" },
];
