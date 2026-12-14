// =============================================================
//  For Business — single source of truth for services & partners
// -------------------------------------------------------------
//  Used by the Home services preview and the For Business page so
//  the two never drift apart.
//
//  Sources: NIFI Partnership Deck 2026 (output/pptx, output/pdf) —
//  "Place Your Brand Inside Research-Led Finance Content", the
//  tailored-package line (content series, classes & webinars,
//  community activations, event & bootcamp sponsorship), the track
//  record slide, and the industry-connections slide. Arthara's
//  description follows arthara.id. Prices and audience metrics in
//  the deck are intentionally NOT published here.
// =============================================================

export const services = [
  {
    id: "brand-placement",
    kind: "Service",
    title: "Brand Placement",
    short: "Your brand inside research-led content on NiFi’s channels.",
    lead: "Place your brand inside research-led finance content. Every placement is written and designed by the NiFi team in our research-led style, then published on NiFi’s channels.",
    // Shown as two side-by-side formats instead of a generic list.
    includes: [],
    formats: [
      {
        name: "Instagram + X",
        items: [
          "1 feed post on Instagram",
          "1 post on X",
          "Copy and design by the NiFi team",
          "Brand mention and tag in the caption",
        ],
        example: {
          src: "/content/journal-krisis.jpg",
          w: 869,
          h: 749,
          alt: "A NiFi Journal post on Instagram",
          caption: "Example: NiFi Journal post",
        },
      },
      {
        name: "Video on Reels, TikTok & X",
        items: [
          "1 video on Instagram Reels, TikTok and X",
          "1 feed post on Instagram",
          "Scripted, filmed and edited by NiFi",
          "Full content ownership for your brand",
          "Brand mention and tag in the caption",
        ],
        example: {
          src: "/content/video-explainer.jpg",
          w: 667,
          h: 1081,
          alt: "A NiFi short video explainer",
          caption: "Example: NiFi short video",
        },
      },
    ],
    addOn: "Paid promotion can be added on top of our organic reach.",
  },
  {
    id: "events",
    kind: "Service",
    title: "Event & Community Activation",
    short: "Sponsor NiFi events, bootcamps and community activations.",
    lead: "Meet NiFi’s community online, in person and on Discord. We run #NiFiBerbagi online class sessions and charity activities, bootcamps, meetups and events with partners, and can tailor an activation around your goals.",
    includes: [
      "Event and bootcamp sponsorship",
      "Co-hosting or sponsoring an online class session",
      "Community activations on Discord and at NiFi meetups",
      "A scope agreed up front: what NiFi runs and what your team provides",
    ],
  },
  {
    id: "academy",
    kind: "Service",
    title: "NiFi Academy",
    short: "Online classes and an equity research incubation program.",
    lead: "NiFi Academy runs online class sessions led by practitioners, and an incubation program that trains students to write equity research for competitions, with mentors from the finance industry.",
    includes: [
      "Classes and webinars built with partners",
      "Speaker sessions with practitioners",
      "Sponsoring the Academy incubation program",
      "Hosting a company visit for Academy participants",
    ],
  },
  {
    id: "arthara",
    kind: "Platform",
    title: "Arthara",
    short: "NiFi’s stock analysis platform for Indonesian equities.",
    lead: "Arthara is NiFi’s stock analysis platform for Indonesian equities. It follows who is buying, selling and holding each IDX stock, alongside company filings and the macro picture.",
    includes: [],
  },
];

// Previous partnerships, grouped by the relationship NiFi has confirmed.
// White monochrome logos live in public/partners/mono (generated from the
// approved logos in public/partners). All logos were supplied by NiFi or come
// from its partnership deck. `stacked` marks a logo whose name sits under the
// mark, so it gets more height to keep the name readable.
export const partnerGroups = [
  { id: "academy", label: "NiFi Academy partners" },
  { id: "partners", label: "Business Partners" },
];

export const partners = [
  { group: "academy", name: "Goldman Sachs", file: "goldman-sachs.png", w: 640, h: 268 },
  { group: "academy", name: "Bloomberg", file: "bloomberg.png", w: 640, h: 129 },
  { group: "academy", name: "CFA Institute", file: "cfa-institute.png", w: 464, h: 101 },
  { group: "academy", name: "Ashmore Asset Management", file: "ashmore.png", w: 640, h: 203 },
  { group: "academy", name: "Mirae Asset Sekuritas", file: "mirae-asset.png", w: 348, h: 144 },
  { group: "academy", name: "BRI Danareksa Sekuritas", file: "bri-danareksa.png", w: 500, h: 223 },
  { group: "academy", name: "Ciptadana Sekuritas", file: "ciptadana.png", w: 616, h: 174 },
  { group: "academy", name: "Kiwoom Sekuritas Indonesia", file: "kiwoom.png", w: 640, h: 197 },
  { group: "academy", name: "Samuel Sekuritas", file: "samuel-sekuritas.png", w: 252, h: 100 },
  { group: "academy", name: "Syailendra Capital", file: "syailendra.png", w: 196, h: 20 },
  { group: "partners", name: "Sucorwave", file: "sucorwave.png", w: 640, h: 127 },
  { group: "partners", name: "Ajaib", file: "ajaib.png", w: 267, h: 84 },
  { group: "partners", name: "Bitget Wallet", file: "bitget.png", w: 688, h: 116 },
  { group: "partners", name: "Doo Financials", file: "doo-financials.png", w: 250, h: 69 },
  { group: "partners", name: "finplan.id", file: "finplan.png", w: 316, h: 90 },
  { group: "partners", name: "ICMSS UI", file: "icmss-ui.png", w: 220, h: 218 },
  { group: "partners", name: "PT Raharja Energi Cepu Tbk", file: "raharja-energi-cepu.png", w: 480, h: 407, stacked: true },
];

// NiFi Academy material (posters supplied by NiFi). The incubation program
// ran Oct 2025 – Feb 2026; class sessions are #NiFiBerbagi online classes,
// newest first. Posters live in public/content/academy.
export const academyIncubation = {
  title: "NiFi Academy Incubation: Research to Win",
  period: "2025–2026",
  summary:
    "A program for Indonesian undergraduates focused on writing equity research papers for competitions, with mentors from the finance industry.",
  steps: ["Open recruitment", "Incubation with mentors", "Company visit", "Graduation"],
  file: "academy-incubation-2025.jpg",
  w: 900,
  h: 1086,
};

export const academyClasses = [
  { title: "From Market View to Investment Thesis", speaker: "Yulianni Liyuwardi", date: "Oct 2026", file: "class-market-view-to-investment-thesis.jpg", w: 720, h: 886 },
  { title: "The System Behind Your Investment", speaker: "Hany Gungoro, CFA", date: "Oct 2026", file: "class-system-behind-your-investment.jpg", w: 720, h: 890 },
  { title: "Market Neutral Portfolio Construction", speaker: "Bagus P. Perdana", date: "Sep 2026", file: "class-market-neutral-portfolio.jpg", w: 720, h: 889 },
  { title: "The Current Market Outlook: After New Policy & MSCI", speaker: "Handi Erawan", date: "Jun 2026", file: "class-market-outlook.jpg", w: 720, h: 889 },
  { title: "Smart Entry Strategy: VWAP", speaker: "@lilbromainsaham", date: "Apr 2026", file: "class-vwap-entry-strategy.jpg", w: 720, h: 885 },
  { title: "Introduction to Smart Money Concept", speaker: "Jamie Runcandell", date: "Feb 2026", file: "class-smart-money-concept.jpg", w: 720, h: 889 },
  { title: "Basic Technical Analysis", speaker: "@dedewizard", date: "Feb 2026", file: "class-basic-technical-analysis.jpg", w: 720, h: 951 },
];

// Equity Research Bootcamp run with ICMSS (poster supplied by NiFi). The
// institutions are the ones printed on the poster's "Speaker Reveal".
export const academyBootcamp = {
  title: "Equity Research Bootcamp",
  file: "bootcamp-equity-research-speakers.jpg",
  w: 1200,
  h: 1500,
  institutions: [
    "Goldman Sachs",
    "Bloomberg",
    "CFA Society Indonesia",
    "Ashmore",
    "Samuel Sekuritas Indonesia",
    "Kiwoom Sekuritas Indonesia",
    "Mirae Asset Sekuritas",
    "BRI Danareksa Sekuritas",
    "Ciptadana Sekuritas",
  ],
};

// NiFi's business units, shown as the orbit in the For Business hero. Logos
// are the unit lockups supplied by NiFi (white versions in public/logos);
// the Arthara mark (white, transparent) circles NiFi Research. `service` is the
// section of the page each unit's card links to. Words are in
// data/business-copy.js (orbit.units).
export const businessUnits = [
  {
    id: "academy",
    logo: "/logos/nifi-academy-white.png",
    w: 1200,
    h: 246,
    service: "academy",
    image: { src: "/content/academy/bootcamp-equity-research-speakers.jpg", w: 1200, h: 1500 },
  },
  {
    id: "media",
    logo: "/logos/nifi-media-white.png",
    w: 1200,
    h: 315,
    service: "brand-placement",
    image: { src: "/content/journal-krisis.jpg", w: 869, h: 749 },
  },
  {
    id: "research",
    logo: "/logos/nifi-research-white.png",
    w: 1200,
    h: 236,
    service: "arthara",
    moon: "/arthara-mark-white.png",
    moonW: 512,
    moonH: 484,
    image: { src: "/research/covers/coal-paradox.jpg", w: 900, h: 1274 },
  },
];
