/*
  Portfolio projects. To add or change work, edit this list.

  slug        short id used in the link, e.g. joshuaruby.com/#fit-identity
  images      file names inside the images/ folder, first one is the cover.
              Leave the list empty to show a placeholder.
  result      one line with a number if you have one (sales, locations, reach)
  thumb       optional image for the home page tile, if the cover crops badly
  thumbPos    optional focus point for the tile crop, e.g. "50% 0%" for the top
  pairs       optional before/after comparisons, shown side by side on the case page:
              { label: "Instagram grid", before: "file.jpg", after: "file.jpg" }
*/
window.PROJECTS = [
  {
    slug: "my-wellness-coach",
    title: "My Wellness Coach",
    client: "FIT Franchise Brands",
    year: "2024",
    discipline: "Identity & Launch",
    role: "Designer, art director",
    deliverables: ["Logo and icon system", "Program brochure", "Pricing sheets", "A-frame and window signage", "Social carousel", "Business cards"],
    summary: "Brand identity and launch materials for My Wellness Coach, a premium one-on-one wellness and nutrition coaching membership offered in MAX and Farrell's studios.",
    challenge: "Launch a new premium membership inside two existing franchise brands, with its own identity that still sits comfortably next to MAX and Farrell's.",
    approach: "The company started with its own direction, MAX Wellness. I pitched an alternative, the my'wellness wordmark with a five-icon system for the program's pillars, and leadership chose it. I then carried it through a brochure, pricing sheets for each brand, in-studio signage, window banners and a social carousel.",
    result: "Launched in 20 studios and signed up more than 200 members.",
    thumb: "mwc-03.jpg",
    thumbPos: "50% 35%",
    images: [
      "mwc-01.jpg", "mwc-05.jpg", "mwc-02.jpg", "mwc-03.jpg",
      "mwc-04.jpg", "mwc-06.jpg", "mwc-07.jpg", "mwc-08.jpg",
      "mwc-09.jpg", "mwc-10.jpg", "mwc-11.jpg", "mwc-12.jpg",
      "mwc-13.jpg"
    ]
  },
  {
    slug: "social-before-after",
    title: "Social Media Before & After",
    client: "FIT Franchise Brands",
    year: "2024–present",
    discipline: "Social",
    role: "Creative lead",
    deliverables: ["Brand refresh", "Social template system", "Recruiting, results and promo posts"],
    summary: "How the MAX and Farrell's social feeds changed after I joined FIT Franchise Brands as the company's first designer.",
    challenge: "The company had never had a designer, so the brand was loose: no consistent colors, type or photography, and every post looked different. Next to competitors, the feeds looked dated.",
    approach: "I refreshed the brand identity with updated colors, logos and a new look and feel, built on a new mission, vision and values. I then turned it into a social template system for recruiting, results and challenge start-date posts, so every studio's feed reads as one brand. The refresh was part of a larger push to bring the brands' marketing up to modern standards.",
    result: "The feeds now read as one brand and hold their own next to national competitors.",
    thumb: "social-after-grid.jpg",
    thumbPos: "50% 0%",
    images: [
      "social-after-01.jpg", "social-after-02.jpg", "social-after-03.jpg",
      "social-after-04.jpg", "social-after-05.jpg", "social-after-06.jpg",
      "social-after-07.jpg", "social-after-08.jpg", "social-after-09.jpg"
    ],
    pairs: [
      { label: "Instagram grid", before: "social-before-grid.jpg", after: "social-after-grid.jpg" },
      { label: "Recruiting post: men wanted", before: "social-before-men.jpg", after: "social-after-07.jpg" },
      { label: "Proof post: 300,000 transformations", before: "social-before-300k.jpg", after: "social-after-04.jpg" },
      { label: "Urgency post: 7 spots left", before: "social-before-spots.jpg", after: "social-after-spots.jpg" }
    ]
  },
  {
    slug: "fxb-direct-mail",
    title: "Direct Mail Redesign",
    client: "FIT Franchise Brands",
    year: "2026",
    discipline: "Direct Mail",
    role: "Designer, art director",
    deliverables: ["EDDM postcards", "8.5x11 mailers", "Localized versions for each studio"],
    summary: "Every Door Direct Mail pieces for MAX and Farrell's challenge launches, redesigned from the mailers the studios used before.",
    challenge: "The old mailers crowded a stock logo lockup, a long bullet list, two testimonials and placeholder location details onto one card, so nothing stood out from across the kitchen counter.",
    approach: "Rebuilt the mailers around one strong photo and one bold headline, moved the offer and start date up front, and gave the proof (member transformations, how the program works) and the studio details their own clear zones. The same system flexes from a Farrell's postcard to multi-studio MAX mailers.",
    result: "Draft. Add response rate, leads, sign-ups, or how many homes and studios the mailers reached.",
    images: [
      "mail-after-01.jpg", "mail-after-03.jpg",
      "mail-after-04.jpg", "mail-after-05.jpg", "mail-after-06.jpg"
    ],
    pairRatio: "2000 / 1451",
    pairs: [
      { label: "Postcard front", before: "mail-before-front.jpg", after: "mail-after-01.jpg" },
      { label: "Postcard back", before: "mail-before-back.jpg", after: "mail-after-02.jpg" }
    ]
  },
  {
    slug: "fxb-collateral",
    title: "Brand Overview Decks",
    client: "FIT Franchise Brands",
    year: "2026",
    discipline: "Brand",
    role: "Designer, art director",
    deliverables: ["Farrell's brand overview deck", "MAX brand overview deck", "Shared slide system"],
    summary: "Brand overview presentations for Farrell's Extreme Bodyshaping and MAX Fitness & Wellness, built as one deck system adapted for each brand.",
    challenge: "Two sister franchise brands needed a clear way to explain who they are, what makes them different and how the program works, to prospective owners, partners and new staff.",
    approach: "Designed one slide system covering mission, vision and values, the four pillars of fitness, nutrition, motivation and results, class types and program benefits, then adapted it to each brand's logo, color and photography so the decks read as siblings.",
    result: "Draft. Add where the decks are used (franchise sales, onboarding) or how many locations use them.",
    thumb: "fxb-collateral-02.jpg",
    images: [
      "fxb-collateral-01.jpg", "fxb-collateral-02.jpg", "fxb-collateral-03.jpg", "fxb-collateral-04.jpg",
      "fxb-collateral-05.jpg", "fxb-collateral-06.jpg", "fxb-collateral-07.jpg", "fxb-collateral-08.jpg",
      "fxb-collateral-09.jpg", "fxb-collateral-10.jpg"
    ]
  },
  {
    slug: "fxb-extravaganza",
    title: "FXB Extravaganza 2023",
    client: "Farrell's Extreme Bodyshaping",
    year: "2023",
    discipline: "Event Branding",
    role: "Designer",
    deliverables: ["Event logo", "Speaker key art", "Badges", "Agenda", "Table tents", "Sponsorship packages"],
    summary: "Identity and print for Extravaganza 2023, Farrell's three-day franchise conference in Brooklyn Park, Minnesota, built around the theme \"As iron sharpens iron, so one person sharpens another.\"",
    challenge: "Give the annual franchise conference its own look for 2023 while keeping it unmistakably Farrell's, across everything from sponsor sales to the name on every badge.",
    approach: "Built a seal-style event logo with crossed katanas, chain and the theme line wrapped around the Farrell's mark, then carried it into speaker key art, a badge system color-coded by attendee type, the agenda, table tents and the sponsorship packages used to sell the event.",
    result: "Draft. Add attendance, number of franchise owners, or sponsorship revenue.",
    thumb: "extrav-02.jpg",
    images: [
      "extrav-01.jpg", "extrav-02.jpg", "extrav-03.jpg", "extrav-04.jpg",
      "extrav-05.jpg", "extrav-06.jpg", "extrav-07.jpg"
    ]
  },
  {
    slug: "fit-identity",
    title: "FIT Logo Concepts",
    client: "FIT Franchise Brands",
    year: "2024",
    discipline: "Identity",
    role: "Designer",
    deliverables: ["Logo concepts", "Brand mark", "Usage studies"],
    summary: "Logo exploration for FIT Franchise Brands, the parent brand behind its fitness franchises.",
    challenge: "The parent company needed its own mark that could sit above its franchise brands without competing with them.",
    approach: "Explored a range of marks and lockups, then tested the strongest ones at small sizes, on merchandise and next to the franchise logos.",
    result: "Draft. Note which concept was chosen and where it is used now.",
    images: [
      "fit-identity-01.png", "fit-identity-02.png", "fit-identity-03.png", "fit-identity-04.png"
    ]
  },
  {
    slug: "challenge-posters",
    title: "National Challenge Winner Posters",
    client: "FIT Franchise Brands",
    year: "2023–2024",
    discipline: "Campaign",
    role: "Concept, design",
    deliverables: ["Posters", "Social versions", "In-studio display"],
    summary: "Posters celebrating the winners of the national body transformation challenge.",
    challenge: "Each winner's story had to feel personal while the series stayed consistent across every location.",
    approach: "Built a poster system around the member's photo and results, with a fixed type and color structure that swaps in each winner.",
    result: "Draft. Add how many winners or locations the series covered.",
    images: [
      "challenge-posters-01.png", "challenge-posters-02.png"
    ]
  },
  {
    slug: "fxb-packaging",
    title: "FXBlender & Supplement Packaging",
    client: "Farrell's Extreme Bodyshaping",
    year: "2021",
    discipline: "Packaging",
    role: "Designer",
    deliverables: ["Packaging", "Labels", "Product mockups"],
    summary: "Packaging for the FXBlender bottle and the Farrell's supplement program.",
    challenge: "Retail products sold in studios needed packaging that looked like one family on the shelf.",
    approach: "Designed the blender bottle graphics and a label system for the supplement line, sharing color, type and layout rules.",
    result: "Draft. Add the number of products in the line.",
    images: [
      "fxb-packaging-01.png", "fxb-packaging-02.png", "fxb-packaging-03.png"
    ]
  },
  {
    slug: "hy-vee",
    title: "Hy-Vee Creative",
    client: "Hy-Vee, via MITTERA",
    year: "2019–2020",
    discipline: "Grocery Retail",
    role: "Senior designer, art director",
    deliverables: ["Print publications", "Studio photography", "Layouts"],
    summary: "Print and photography work for the Midwest grocery chain Hy-Vee.",
    challenge: "Dense product content and fixed press dates for a large grocery client.",
    approach: "Designed layouts and directed custom studio photography, carrying each piece through to print.",
    result: "Draft. Add circulation or the number of pieces produced.",
    thumb: "hy-vee-02.jpg",
    thumbPos: "50% 20%",
    images: [
      "hy-vee-01.jpg", "hy-vee-02.jpg", "hy-vee-03.png", "hy-vee-04.png", "hy-vee-05.png",
      "hy-vee-06.jpg", "hy-vee-07.png", "hy-vee-08.png", "hy-vee-09.jpg"
    ]
  },
  {
    slug: "fxb-retail",
    title: "Retail Display & Convention Booth",
    client: "Farrell's Extreme Bodyshaping",
    year: "2020",
    discipline: "Environmental",
    role: "Designer",
    deliverables: ["Retail display", "Convention booth", "Large format print"],
    summary: "An in-studio retail display and a trade show booth for franchise recruiting.",
    challenge: "Carry the brand into physical space, from a studio wall to a convention floor.",
    approach: "Designed large-format graphics and layouts that read from a distance and work with real fixtures.",
    result: "Draft. Add the event name or the number of studios with the display.",
    images: []
  },
  {
    slug: "fxb-merch",
    title: "Challenge Shirts & Merch",
    client: "Farrell's Extreme Bodyshaping",
    year: "2021–2022",
    discipline: "Merchandise",
    role: "Designer",
    deliverables: ["Seasonal challenge shirts", "Apparel", "Promotional items"],
    summary: "Seasonal challenge shirts and brand merchandise members actually wear.",
    challenge: "A new shirt every challenge season, each one different but clearly part of the brand.",
    approach: "Created seasonal graphics and a merch line, designed within screen printing and production limits.",
    result: "Draft. Add units sold or how many seasons the shirts ran.",
    images: []
  }
];
