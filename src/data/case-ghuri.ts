// Ghuri — concept travel app. Edit text here; the page reads from this file.

const IMG = "/projects/ghuri";

export const ink = "#0D1F1B";
export const lime = "#CFF26E";
export const mist = "#EFF2EE";

export const meta = {
  tag: "CONCEPT · MOBILE APP · TRAVEL",
  title: "Plan a whole Bangladesh trip in *one* message.",
  intro:
    "Ghuri (ঘুরি, \"let's roam\") is a travel app concept for Bangladesh: stays, flights, cars and boats in one place, with an AI that plans the trip and books it in one go. A self-initiated project to explore AI-first booking and a design system with a strong point of view.",
  cover: `${IMG}/shot-ai.webp`,
  words: [
    { text: "ঘুরি", lang: "bn", note: "BANGLA" },
    { text: "Ghuri", lang: "en", note: "SAY IT" },
    { text: "let's roam", lang: "en", note: "MEANS" },
  ],
  facts: [
    { label: "TYPE", value: "Self-initiated concept" },
    { label: "YEAR", value: "2026" },
    { label: "MY ROLE", value: "Direction, UX, UI, system" },
    { label: "SCOPE", value: "17 screens · iOS/Android" },
  ],
};

export const premise = [
  { icon: "Layers", label: "THE PREMISE", body: "Stays, flights, cars and boats usually mean four different places to book." },
  { icon: "Sparkles", label: "THE BET", body: "One message to an AI should be enough to plan and book the whole trip." },
  { icon: "MapPinned", label: "THE SETTING", body: "Bangladeshi places, operators, BDT prices and local wallets from day one." },
];

export const palette = [
  { name: "Delta ink", hex: "#0D1F1B", use: "Text, buttons, nav, dark screens", fg: "#FFFFFF" },
  { name: "Paddy lime", hex: "#CFF26E", use: "Active states and key highlights. Only ever behind dark ink.", fg: "#0D1F1B" },
  { name: "Morning mist", hex: "#EFF2EE", use: "App background", fg: "#0D1F1B" },
  { name: "White", hex: "#FFFFFF", use: "Cards, sheets, search", fg: "#0D1F1B" },
  { name: "River slate", hex: "#5E6B66", use: "Secondary text, 4.9:1 on mist", fg: "#FFFFFF" },
  { name: "Sunset", hex: "#FF7B47", use: "Deals and price drops only", fg: "#0D1F1B" },
];

/** The one plan designed in Figma. Other chips are shown, but only this one runs. */
export const otherChips = ["Weekend in Sylhet", "Saint Martin honeymoon", "Sundarbans by boat"];

export const prompts = [
  {
    chip: "Cox's Bazar under 25k",
    ask: "3 days in Cox's Bazar for 2 of us, 11–13 Dec. Budget 25k. A beach hotel and one boat ride, please.",
    steps: ["24 beachfront stays in Kolatoli", "6 flights from Dhaka compared", "Airport pickup available", "Sunset speedboat at Inani", "Balancing your budget"],
    title: "Cox's Bazar, 3 days by the sea",
    dates: "11–13 Dec · 2 travellers",
    under: "BDT 1,160 under budget",
    total: "BDT 23,840",
    items: [
      { kind: "Flight", icon: "Plane", time: "10:30", name: "Dhaka to Cox's Bazar", meta: "US-Bangla, 1h 05m", price: "9,200" },
      { kind: "Car", icon: "Car", time: "11:45", name: "Airport pickup", meta: "Toyota Noah with driver", price: "1,800" },
      { kind: "Stay", icon: "BedDouble", time: "2:00 pm", name: "Ocean Breeze Resort", meta: "Deluxe sea view, 2 nights", price: "9,840" },
      { kind: "Boat", icon: "Sailboat", time: "4:30 pm", name: "Sunset speedboat", meta: "Inani Beach, 1 hour", price: "3,000" },
    ],
  },
];

export const flow = [
  { key: "results", label: "Results", image: `${IMG}/s-results.webp`, note: "86 stays. Filters as chips, a map one tap away." },
  { key: "details", label: "Details", image: `${IMG}/s-details.webp`, note: "Photo first. The place fills the screen before a word is read." },
  { key: "room", label: "Room", image: `${IMG}/s-room.webp`, note: "Free cancellation and breakfast shown on the card, not hidden in terms." },
  { key: "dates", label: "Dates", image: `${IMG}/s-dates.webp`, note: "Dates and guests in one sheet. The ink button says exactly what you get: 2 nights." },
  { key: "review", label: "Review", image: `${IMG}/s-review.webp`, note: "Every taka explained before payment, including the promo." },
  { key: "payment", label: "Pay", image: `${IMG}/s-payment.webp`, note: "bKash first, because a mobile wallet is how many people here pay." },
  { key: "confirmed", label: "Done", image: `${IMG}/s-confirmed.webp`, note: "Confetti, then a nudge: let AI finish the rest of the trip." },
];

export const wallets = [
  { key: "bkash", name: "bKash", meta: "01712-•••678, linked", color: "#E2136E" },
  { key: "nagad", name: "Nagad", meta: "Link your account", color: "#F7941D" },
  { key: "rocket", name: "Rocket", meta: "Link your account", color: "#8C3494" },
  { key: "card", name: "Visa ·· 4417", meta: "Expires 08/28", color: "#1A1F71" },
];

export const radii = [
  { key: "tile", label: "Tiles & inputs", r: 16 },
  { key: "card", label: "Cards & sheets", r: 24 },
  { key: "photo", label: "Photo cards", r: 32 },
  { key: "pill", label: "Buttons, chips, nav", r: 999 },
];

export const principles = [
  { icon: "Image", title: "Photo first", body: "Every place is shown big before it is described. Controls float on glass so the image keeps the screen." },
  { icon: "Sparkles", title: "One bold thing", body: "AI Mode is the only iridescent element. Lime marks the one thing that is active right now." },
  { icon: "Hand", title: "Thumb friendly", body: "Targets of 44px or more, the main action pinned at the bottom in an ink bar, nav floating above the home indicator." },
  { icon: "MapPinned", title: "Local by default", body: "BDT prices, bKash, Nagad and Rocket, +880 sign-in, Bangladeshi places and operators." },
];

export const shots = [
  { src: `${IMG}/shot-onboarding.webp`, alt: "Ghuri splash, onboarding, login and home screens" },
  { src: `${IMG}/shot-ai-chat.webp`, alt: "Ghuri AI trip planner chat" },
  { src: `${IMG}/shot-stays.webp`, alt: "Ghuri stay results, details, room and dates" },
  { src: `${IMG}/shot-checkout.webp`, alt: "Ghuri review, payment, confirmation and voucher" },
  { src: `${IMG}/shot-pay.webp`, alt: "Ghuri payment with bKash and booking confirmed" },
  { src: `${IMG}/shot-trips.webp`, alt: "Ghuri my trips, itinerary and profile" },
  { src: `${IMG}/shot-overview.webp`, alt: "All Ghuri screens at an angle" },
];

export const next = [
  "Test the one-message planner with 5 real travellers: do they trust a plan they didn't build?",
  "Check whether \"Swap\" on each booking is enough control, or people want to start from a blank plan",
  "Measure how many taps a full trip takes with AI versus booking each part by hand",
];
