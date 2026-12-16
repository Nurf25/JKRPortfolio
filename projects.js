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
  layout      optional "pairs-wide": wide pieces run the full width, the rest sit two to a row
              optional "two": every piece two to a row
  feature     optional highlighted set of images shown above the gallery, full width:
              { title, kicker, text, images: [...] }
  galleryTitle optional heading above the gallery
  note        optional text card shown at the end of the gallery: { title: "...", text: "..." }
  study       optional long-form case study (see the MAX website entry): the original
              design with problem notes, a competitor research table, and the new
              design shown section by section with numbered notes on what changed and why
*/
window.PROJECTS = [
  {
    slug: "max-website",
    title: "MAX Studio Website Redesign",
    client: "MAX Fitness & Wellness",
    year: "2026",
    discipline: "Web & UX",
    role: "Research, UX and design",
    deliverables: ["Competitor audit", "Studio landing page concept", "Booking flow", "Working prototype"],
    summary: "A research-led redesign of the MAX Marlboro, NJ studio page, rebuilt around one always-on offer: your first class is free.",
    challenge: "The studio page led with a monthly promo that changed every month, while the free class sat behind a second, weaker button. Booking it sent visitors to a separate calendar site, and the studio's strongest selling point, a 10-week money-back guarantee, was buried near the bottom.",
    approach: "I audited the nearest competing studios (Burn Boot Camp, Orangetheory and F45) to see how they get a first-timer through the door, then rebuilt the page around what worked: one permanent offer, proof of a real local studio up front, and booking that never leaves the page.",
    result: "Draft. Concept, not yet live.",
    thumb: "max-web-after-hero.jpg",
    thumbPos: "0% 0%",
    images: ["max-web-after-hero.jpg"],
    prototype: "https://claude.ai/artifact/22fepT3YqfyS8TTQbt3f2P",
    study: {
      before: {
        intro: "The live Marlboro page, captured December 2026. It looks polished, but a first-time visitor has to work to find the free class.",
        shots: [
          { img: "max-web-before-hero.jpg", notes: [
            { title: "The headline offer changes every month", text: "The hero leads with a rotating promo. In early December it read \"Exclusive December Deals\" with no price or details; today it is a $99 first month." },
            { title: "Two buttons, two different paths", text: "\"Claim offer\" opens a form, while \"Book your free class\" is the weaker black button with nothing explaining what the free class includes." }
          ]},
          { img: "max-web-before-contact.jpg", notes: [
            { title: "No proof of a local studio up front", text: "Phone and address sit below the hero, with no Google rating, hours or map." }
          ]},
          { img: "max-web-before-booking.jpg", notes: [
            { title: "Booking leaves the site", text: "The free-class button jumps to a separate, plain calendar site with a different look. That break in the experience is where trust drops mid-signup." }
          ]},
          { img: "max-web-before-guarantee.jpg", notes: [
            { title: "The best selling point is buried", text: "MAX's 10-week money-back guarantee, stronger than anything nearby competitors offer, sits near the bottom of the page." }
          ]}
        ]
      },
      research: {
        intro: "I looked at the three studios nearest to Marlboro and how each gets a first-timer through the door. Every one of them puts a permanent trial at the top of the page. MAX was the only one leading with a rotating deal.",
        cols: ["Brand", "Lead offer", "Cost", "How you claim it", "Risk-reducer"],
        rows: [
          ["MAX (before)", "Monthly promo; free class as second button", "Free class", "Form pop-up, or a separate calendar site", "10-week money-back, low on the page"],
          ["Burn Boot Camp", "1-Day Free Trial", "Free", "Same-page pop-up, 4 fields", "Childwatch and nutrition guidance included"],
          ["Orangetheory", "First Class Free, plus a seasonal promo", "Free", "3-step form with a step counter", "30-day money-back on membership"],
          ["F45", "14-Day Trial", "$29, card up front", "2-step checkout", "HSA/FSA eligibility banner"]
        ],
        takeaways: [
          { title: "Make the offer permanent", text: "Orangetheory's two layers, an always-on free class plus a rotating promo, was the closest model for MAX." },
          { title: "Keep what MAX already does better", text: "No free-trial competitor offers a guarantee as strong as MAX's, and MAX's per-studio pages beat Orangetheory's national-only page for local search." },
          { title: "Avoid friction", text: "F45's card-up-front checkout adds a step a get-them-in-the-door goal doesn't need, so the new booking asks for no card." }
        ]
      },
      after: {
        intro: "The new page, section by section. Each number marks a change and the reason behind it.",
        shots: [
          { img: "max-web-after-hero.jpg", notes: [
            { title: "One permanent offer as the headline", text: "\"Your first class is free\" every month, with what's included listed right under it. Every nearby competitor names its trial in the first line.", seen: "Burn Boot Camp, Orangetheory" },
            { title: "The monthly deal moves to a thin top banner", text: "The seasonal hook stays, but no longer competes with the main button.", seen: "Orangetheory" },
            { title: "A free-class button pinned in the nav", text: "The sticky nav carries the offer, so it is one tap away from anywhere on the page.", seen: "Burn Boot Camp, Orangetheory, F45" },
            { title: "A location card on the hero", text: "Google rating, address, phone and hours prove this is a real, well-reviewed local studio before the page asks for anything.", seen: "Burn Boot Camp, Orangetheory" }
          ]},
          { img: "max-web-after-schedule.jpg", notes: [
            { title: "What happens at your first class, in three steps", text: "Answers the \"what am I walking into\" fear before it stops a booking." },
            { title: "A real weekly schedule with a button on every class", text: "Visitors pick an actual time slot instead of a vague \"book now\".", seen: "Burn Boot Camp" }
          ]},
          { img: "max-web-after-book-1.jpg", notes: [
            { title: "Booking stays on the page", text: "A pop-up whose headline names the offer and lists what's included. The old form never said what was being claimed.", seen: "Burn Boot Camp, F45" }
          ]},
          { img: "max-web-after-book-2.jpg", notes: [
            { title: "Three counted steps, no card", text: "A step counter shows how close the visitor is to done, and the class list matches the main page's look.", seen: "Orangetheory" }
          ]},
          { img: "max-web-after-proof.jpg", notes: [
            { title: "The guarantee moves up, next to results in numbers", text: "MAX's money-back guarantee is its biggest advantage, so it now sits beside average results and real Google reviews.", seen: "Orangetheory" }
          ]},
          { img: "max-web-after-join.jpg", notes: [
            { title: "Every membership starts with the free class", text: "Plan cards for comparing at a glance, each pointing back to the same first step.", seen: "Burn Boot Camp, F45" }
          ]},
          { img: "max-web-after-faq.jpg", notes: [
            { title: "A first-visit FAQ", text: "\"What if I'm out of shape?\", \"What should I bring?\", \"When should I arrive?\": the questions that keep people from a first visit.", seen: "Burn Boot Camp" }
          ]},
          { img: "max-web-after-exit.jpg", notes: [
            { title: "One last reminder before leaving", text: "An exit pop-up repeats the free class for visitors about to leave.", seen: "Orangetheory" }
          ]}
        ]
      }
    }
  },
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
      "hy-vee-01.jpg",
      "hy-vee-03.png", "hy-vee-04.png", "hy-vee-05.png", "hy-vee-07.png", "hy-vee-08.png",
      "hy-vee-02.jpg", "hy-vee-06.jpg", "hy-vee-09.jpg"
    ],
    layout: "pairs-wide",
    note: {
      title: "How I made this",
      text: "Placeholder: a few lines on how this work came together, such as the shoot, the layout process and the press schedule. Josh to supply the copy."
    }
  },
  {
    slug: "hy-vee-seasons",
    title: "Hy-Vee Seasons Magazine",
    client: "Hy-Vee, via MITTERA",
    year: "2019",
    discipline: "Editorial",
    role: "Designer",
    deliverables: ["Magazine spreads", "Feature section design", "Recipe and food layouts"],
    summary: "Spreads for the March 2019 issue of Seasons, Hy-Vee's monthly food, life and health magazine, including a March Madness basketball section I designed start to finish.",
    challenge: "Seasons runs more than 100 pages an issue, mixing features, recipes, celebrity interviews and vendor ads on a fixed print schedule, and every section needs its own personality inside one magazine.",
    approach: "I designed spreads across the issue and took full creative ownership of its basketball feature, building that section's look from the court, the ball and the tournament bracket.",
    result: "Draft. Add circulation or the number of stores the issue reached.",
    thumb: "seasons-hoops-02.jpg",
    thumbPos: "60% 50%",
    images: [
      "seasons-cover.jpg",
      "seasons-01.jpg", "seasons-02.jpg", "seasons-03.jpg", "seasons-04.jpg",
      "seasons-05.jpg", "seasons-06.jpg", "seasons-07.jpg", "seasons-08.jpg",
      "seasons-09.jpg", "seasons-10.jpg", "seasons-11.jpg", "seasons-12.jpg"
    ],
    layout: "two",
    galleryTitle: "More from the issue",
    feature: {
      title: "Mad About Hoops",
      kicker: "Full creative control",
      text: "The issue's March Madness section was mine from first sketch to final file: the Mad About Hoops opener, Slam Dunk cookies, game-day party food and a Bracketology spread that turns the tournament bracket into a menu.",
      images: ["seasons-hoops-01.jpg", "seasons-hoops-02.jpg", "seasons-hoops-03.jpg", "seasons-hoops-04.jpg", "seasons-hoops-05.jpg"]
    }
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
