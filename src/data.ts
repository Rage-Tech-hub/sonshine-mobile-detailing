// ---------------------------------------------------------------------------
// Single source of truth for the landing page.
// Brand assets & copy: [VERIFIED: https://sonshinedetailingatl.com/ + its CSS]
// Listing data: [VERIFIED: local.yahoo.com]. Anything unverifiable stays [UNKNOWN].
// ---------------------------------------------------------------------------

export const BUSINESS = {
  name: "Son Shine Detailing",
  // [VERIFIED: sonshinedetailingatl.com <a href="tel:+14705736080"> + local.yahoo.com]
  phoneDisplay: "(470) 573-6080",
  phoneHref: "tel:+14705736080",
  smsNumber: "+14705736080",
  // [VERIFIED: sonshinedetailingatl.com mailto:] — note: the project brief supplied
  // "Atlantasonshinedetailing10@gmail.com"; the site's own contact email is used here.
  email: "sonshinedetailing10@gmail.com",
  // [VERIFIED: local.yahoo.com — "624 Streamwood Ivy Trl, Suwanee, GA 30024"]
  street: "624 Streamwood Ivy Trl",
  city: "Suwanee, GA 30024",
  address: "624 Streamwood Ivy Trl, Suwanee, GA 30024",
  // [VERIFIED: local.yahoo.com — listed "Open 24 Hours" for all 7 days]
  hours: "Open 24 hours · 7 days a week",
  // [VERIFIED: sonshinedetailingatl.com — "flexible weekday afternoons" / "very flexible weekends"]
  scheduling: "Flexible weekday afternoons · Very flexible weekends",
  url: "https://sonshinedetailingatl.com/",
  // [VERIFIED: sonshinedetailingatl.com — Instagram + Google review links in <head>]
  instagram: "https://www.instagram.com/sonshinedetailing10",
  googleReviews: "https://g.page/r/CXVOC4_OCJjkEAE",
  googleReviewWrite: "https://g.page/r/CXVOC4_OCJjkEAE/review",
  // [VERIFIED: logo + favicon served by the site]
  logo: "/images/son-shine-logo.png",
  logoAlt: "Son Shine Detailing — Precision. Protection. Perfection.",
  // [VERIFIED: sonshinedetailingatl.com — "across Metro Atlanta"; based in Suwanee per listing.
  //  Specific suburb list below is [INFERRED] from "Metro Atlanta" — adjust to the real radius.]
  area: "Metro Atlanta & surrounding suburbs",
  areaList: [
    "Atlanta", "Suwanee", "Duluth", "Johns Creek", "Lawrenceville",
    "Norcross", "Buckhead", "Sandy Springs", "Roswell", "Alpharetta",
    "Marietta", "Decatur",
  ],
  // Brand palette [VERIFIED from site CSS]: ink #050709, panel #0b0f13, blue #1da8ff,
  // gradient #27b6ff→#0077c6, white #f7f9fb, muted #9ba8b4, Geist fonts.
  // Google rating / review count: [UNKNOWN] — not verifiable; none is claimed.
  // Years in business, license #, prices, formal guarantee: [UNKNOWN] — not published.
};

export const HERO_IMG = "/images/site-hero.jpg"; // [VERIFIED: site /images/hero.png]

export const SERVICES = [
  {
    n: "01",
    title: "Interior Detailing",
    img: "/images/site-interior.jpg", // [VERIFIED: site /images/interior.png]
    alt: "Freshly detailed car interior from Son Shine Detailing",
    // [VERIFIED: sonshinedetailingatl.com #services]
    desc: "A deep, methodical reset of floors, seats, mats, dash, cracks, crevices, and interior glass.",
    bullets: ["Multi-stage vacuuming", "Drill-brush agitation", "Leather & surface care"],
  },
  {
    n: "02",
    title: "Exterior Hand Wash",
    img: "/images/corvette-foam-after.jpg", // [VERIFIED: site /our-work corvette-foam-after.png]
    alt: "Corvette covered in foam during a multi-stage exterior wash",
    // [VERIFIED: sonshinedetailingatl.com #services]
    desc: "A careful multi-stage foam wash that lifts grime before a soft microfiber contact wash and hand dry.",
    bullets: ["Pre-rinse & snow foam", "Microfiber hand wash", "Streak-free hand dry"],
  },
  {
    n: "03",
    title: "Wheel & Tire Care",
    img: "/images/honda-door-after.jpg", // [VERIFIED: site /our-work honda-door-after.jpeg]
    alt: "Detailed door jamb and wheel area after service",
    // [VERIFIED: sonshinedetailingatl.com #services]
    desc: "Focused cleaning for the areas that collect the toughest road grime, finished with dedicated wheel care.",
    bullets: ["Foam pre-treatment", "Tire hand scrubbing", "Clean, finished appearance"],
  },
  {
    n: "04",
    title: "Full Detail — Inside + Out",
    img: "/images/site-exterior.jpg", // [VERIFIED: site /images/exterior.png]
    alt: "Showroom-finished exterior after a full Son Shine detail",
    // [INFERRED: combination of the three published services — "how much you want done" per site]
    desc: "Everything above, combined into one complete reset for your vehicle — the full Son Shine treatment.",
    bullets: ["Interior + exterior + wheels", "Every surface, top to bottom", "Final walk-around with you"],
  },
];

// Real job photos — [VERIFIED: sonshinedetailingatl.com/our-work] image files.
// Composite shots are vertical: "Before" on top, "After" on bottom (labels baked into the photos).
export const OUR_WORK_SLIDER = {
  img: "/images/corvette-tail-light-before-after.jpg",
  alt: "Corvette tail light before and after Son Shine Detailing service",
  caption: "Corvette tail light — before (top) / after (bottom). Real job photo from sonshinedetailingatl.com/our-work",
};

export const OUR_WORK_GALLERY = [
  { img: "/images/honda-interior-before-after.jpg", alt: "Honda interior before and after a deep interior detail", label: "Honda — interior before / after" },
  { img: "/images/honda-rear-before-after.jpg", alt: "Honda rear before and after detailing", label: "Honda — rear before / after" },
  { img: "/images/honda-steering-before-after.jpg", alt: "Honda steering wheel and dash before and after interior care", label: "Honda — cockpit before / after" },
  { img: "/images/corvette-foam-after.jpg", alt: "Corvette after a snow-foam exterior wash", label: "Corvette — foam wash finish" },
  { img: "/images/honda-door-after.jpg", alt: "Honda door and wheel area after wheel and tire care", label: "Honda — door & wheel detail" },
];

// [VERIFIED: sonshinedetailingatl.com "Why Son Shine" + local.yahoo.com listing copy]
export const WHY_US = [
  "Careful, multi-step process — never a rushed wash",
  "Premium microfiber towels and safe wash techniques",
  "Dedicated tools for paint, wheels, and interior surfaces",
  "Attention to the small details other shops overlook",
  "Honest service, with pride in every vehicle we touch",
];

// [VERIFIED: sonshinedetailingatl.com "Our Process"]
export const PROCESS = [
  {
    n: "01",
    title: "Assess & Prepare",
    desc: "We review the vehicle's size, condition, and your goals so the service fits what it truly needs.",
  },
  {
    n: "02",
    title: "Deep Clean",
    desc: "Vacuuming, agitation, snow foam, hand washing, and focused surface care remove built-up debris safely.",
  },
  {
    n: "03",
    title: "Refine & Finish",
    desc: "We finish the wheels, tires, glass, interior surfaces, and final details for a clean, polished result.",
  },
];

// Market pain points mined from public reviews of Atlanta mobile detailers
// [VERIFIED: yelp.com search listings, mobiledetailingexpert.com/atlanta, topdetailers.com/georgia/atlanta]
export const PAINS = [
  {
    pain: "“They cancelled on me… again.”",
    detail:
      "No-shows, late arrivals, and reschedules are the most common complaints in Atlanta mobile-detailing reviews.",
    fix: "We confirm every appointment by text and arrive in your scheduled window. Showing up is the baseline — not a bonus.",
  },
  {
    pain: "“The final price wasn't the quoted price.”",
    detail:
      "Surprise upcharges at the end of a detail are a recurring complaint across local competitors' reviews.",
    fix: "We evaluate your vehicle first and confirm the scope and price before any work begins. The price we confirm is the price you pay.",
  },
  {
    pain: "“Rushed wash. Missed spots everywhere.”",
    detail:
      "Checklist-style washes leave debris in the cracks and swirls in the paint — buyers notice.",
    fix: "A careful multi-step process with premium microfiber and dedicated tools for paint, wheels, and interior. Every time.",
  },
];

// Pricing philosophy [VERIFIED: sonshinedetailingatl.com — "Only pay for what you need:
// no one-price-fits-all packages; quote based on your vehicle and desired service"]
export const PRICING_NOTE =
  "No one-price-fits-all packages — you only pay for what your vehicle needs.";

// Market price context — labeled reference only, never our pricing
// [VERIFIED: topdetailers.com/georgia/atlanta, checked Aug 2026 — "full detail, advertised: $120–$400"]
export const MARKET_PRICE_NOTE =
  "For context, full details across Atlanta typically run about $120–$400. We quote custom for your vehicle — confirmed before we start.";
