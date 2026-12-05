/* ─────────────────────────────────────────────────────────────────────────────
   Collection Models — single source of truth for all family detail pages
   ───────────────────────────────────────────────────────────────────────────── */

/* ── Shared sub-types ──────────────────────────────────────────────────────── */

export type ModelVariant = {
  name:     string;
  area:     string;
  bedrooms: string;
  price:    string;  // Raw string — only surfaced in UI when priceDisplay === "shown"
};

export type ModelFloorPlan = {
  variantName: string;  // Must match a variant.name in the same model
  src:         string;
  alt?:        string;
  label?:      string;
};

export type RelatedProject = {
  imageSrc?: string;
  imageAlt?: string;
  title:     string;
  location:  string;
  category:  string;
  href?:     string;
  year?:     string | number;
};

/* ── HomeModel ─────────────────────────────────────────────────────────────── */

export type HomeModel = {
  /* Core identity */
  slug:       string;
  eyebrow:    string;
  heading:    string;
  subheading: string;
  badge:      string;

  /* Hero — omitted gracefully when not set */
  heroImageSrc?: string;
  heroImageAlt?: string;
  /* Mobile-only hero image framing. Overrides object-position below md breakpoint.
     Example: "75% center". When absent, default browser object-position applies. */
  heroMobileObjectPosition?: string;
  /* When set, the hero container uses this aspect-ratio instead of a fixed clamp() height.
     Use for panoramic images where the full frame must be visible (no crop).
     Example: "3000 / 953". When absent, the default clamp() height behavior applies. */
  heroAspectRatio?: string;
  /* Mobile-only height override for panoramic heroes where the native aspect-ratio would
     produce an unusably short container on small viewports. Only applied below md (767px).
     Example: "clamp(220px, 52vw, 340px)". When absent, aspect-ratio drives height on all viewports. */
  heroMobileHeight?: string;

  /* Pricing display rule.
     "shown"      → render variant.price (only set when real prices exist)
     "on-request" → suppress price string; show "Private offer on request"
     undefined    → treated as "on-request" */
  priceDisplay?: "shown" | "on-request";

  /* About / editorial */
  description: string[];

  /* Who this collection is designed for */
  audience?: string[];

  /* What architecturally defines this collection */
  differentiators?: { title: string; body: string }[];

  /* Specifications table */
  specs: { label: string; value: string }[];

  /* Image gallery — lead image + thumbnail strip; section only renders when non-empty */
  gallery?: { src: string; alt?: string }[];

  /* Floor plans — section only renders when array is non-empty */
  floorPlans?: ModelFloorPlan[];

  /* Variants / size configurations */
  variants: ModelVariant[];

  /* What can be adapted per project */
  customizable?: string[];

  /* Delivery / build path summary */
  deliverySummary?: string[];

  /* Includes / excludes */
  includes: string[];
  excludes: string[];

  /* Related built projects */
  relatedProjects?: RelatedProject[];

  /* FAQ */
  faq: { question: string; answer: string }[];

  /* Back-link */
  relatedHref:  string;
  relatedLabel: string;
};

/* ═══════════════════════════════════════════════════════════════════════════ */
/*  CLASSIC                                                                    */
/* ═══════════════════════════════════════════════════════════════════════════ */

export const classicModel: HomeModel = {
  slug:       "classic",
  eyebrow:    "Classic Soleta Homes",
  heading:    "Timeless timber.\nBuilt to last generations.",
  subheading:
    "Classic is the most requested Soleta family of homes. It offers generous proportions, is built with enduring materials, and its architecture makes it feel naturally at home in any landscape.",
  badge: "Most popular",

  heroImageSrc:    "https://img.soletahomes.com/classic-hero-3000x953.webp",
  heroImageAlt:    "Exterior of a Classic Soleta home",
  heroAspectRatio: "3000 / 953",
  // Mobile: override panoramic aspect-ratio with a usable height; object-cover crops at 30% left.
  heroMobileHeight:         "clamp(220px, 52vw, 340px)",
  heroMobileObjectPosition: "center center",

  priceDisplay: "on-request",

  description: [
    "Soleta Classic was born from a simple conviction: a home should work with nature, not against it. Post-and-beam construction in engineered timber, natural insulation, and passive solar orientation combine to create a home that stays warm in winter and cool in summer — without relying on costly systems.",
    "Every Soleta Classic home is built in our factory, under controlled conditions, then transported and assembled on your site in a matter of weeks, depending on the model and size. The result is a home with the quality of fine joinery and the speed of modern manufacturing.",
    "Our modular exoskeleton system means the Classic can grow with your family. Add a new wing, a studio, or a covered terrace — without demolishing or disturbing the existing structure.",
  ],

  audience: [
    "Permanent family residences with an 80-plus-year horizon",
    "Multi-generational families who need space that can adapt over time",
    "Clients who want the quality of full-time living in a home made from natural materials",
    "First-time home owners looking for a clear, mature, and proven starting point",
  ],

  differentiators: [
    {
      title: "Post & beam structure",
      body:  "The exposed glulam structure provides structural honesty — you see exactly what holds the home up. The posts and beams become part of the architecture instead of being hidden behind finishes.",
    },
    {
      title: "Modular by design",
      body:  "The Soleta exoskeleton is designed from day one for future extensions. New rooms, wings, or covered terraces connect at structural points planned in advance — no demolition, no disruption.",
    },
    {
      title: "Natural insulation system",
      body:  "Walls insulated with natural materials provide thermal mass and acoustic calm. No synthetic foams. No petrochemical insulation. The material breathes with the climate.",
    },
    {
      title: "ZeroEnergy ready",
      body:  "Solar, geothermal, or micro-hydro systems can be integrated from the design stage or added later without structural modifications. Soleta Classic homes are designed for the long term.",
    },
  ],

  specs: [
    { label: "Structure",     value: "Post & beam glulam timber frame" },
    { label: "Insulation",    value: "Natural wood fibre." },
    { label: "Energy class",  value: "A+ — ZeroEnergy option available" },
    { label: "Build time",    value: "Factory: 6–12 weeks · On-site: 4–10 weeks" },
    { label: "Lifespan",      value: "80+ years" },
    { label: "Foundation",    value: "Ground screws (KSF) or concrete" },
  ],

  gallery: [
    {
      src: "https://img.soletahomes.com/classic-gallery-exterior-01-1800x1200.webp",
      alt: "Classic Soleta home exterior — front facade with timber structure",
    },
    {
      src: "https://img.soletahomes.com/classic-gallery-exterior-02-1800x1200.webp",
      alt: "Classic Soleta home exterior — side elevation in natural landscape",
    },
    {
      src: "https://img.soletahomes.com/classic-gallery-interior-03-1800x1012.webp",
      alt: "Classic Soleta home interior — open living area with natural light",
    },
    {
      src: "https://img.soletahomes.com/classic-gallery-exterior-04-1800x1200.webp",
      alt: "Classic Soleta home exterior — architectural detail and cladding",
    },
    {
      src: "https://img.soletahomes.com/classic-gallery-exterior-05-1800x1201.webp",
      alt: "Classic Soleta home exterior — terrace and glazing",
    },
    {
      src: "https://img.soletahomes.com/classic-gallery-interior-06-1800x1198.webp",
      alt: "Classic Soleta home interior — dining and kitchen space",
    },
    {
      src: "https://img.soletahomes.com/classic-gallery-exterior-07-1800x1201.webp",
      alt: "Classic Soleta home exterior — garden and landscape view",
    },
    {
      src: "https://img.soletahomes.com/classic-gallery-interior-08-1800x1198.webp",
      alt: "Classic Soleta home interior — bedroom with timber finishes",
    },
    {
      src: "https://img.soletahomes.com/classic-gallery-interior-09-1800x1207.webp",
      alt: "Classic Soleta home interior — detail with natural materials",
    },
    {
      src: "https://img.soletahomes.com/classic-gallery-interior-10-1800x1198.webp",
      alt: "Classic Soleta home interior — warm timber surfaces and natural light",
    },
    {
      src: "https://img.soletahomes.com/classic-gallery-interior-11-1800x1013.webp",
      alt: "Classic Soleta home interior — living space with exposed structure",
    },
  ],
  floorPlans: [],  // No assets yet — section omitted at render time

  variants: [
    { name: "Soleta Classic\nCasa Almara",  area: "48 m²",  bedrooms: "1–2 bedrooms", price: "From €X" },
    { name: "Soleta Classic\nCasa Virelia", area: "72 m²",  bedrooms: "2–3 bedrooms", price: "From €X" },
    { name: "Soleta Classic\nCasa Cortina", area: "95 m²",  bedrooms: "3 bedrooms",   price: "From €X" },
    { name: "Soleta Classic\nCasa Lumira",  area: "120 m²", bedrooms: "3–4 bedrooms", price: "From €X" },
  ],

  customizable: [
    "Internal layout configuration and room distribution",
    "Exterior cladding material — timber species, finish, and colour",
    "Window placement, size, and glazing specification",
    "Kitchen and bathroom layout, as well as the level of finish",
    "Addition of a terrace, a carport, or a studio wing",
    "Foundation type — ground screws or concrete slab",
    "ZeroEnergy system specification",
  ],

  deliverySummary: [
    "Initial consultation and site visit — we study the property before any design begins",
    "Design and planning phase — options are presented, and the documentation for permitting is handled on your behalf",
    "Factory manufacturing of all structural elements — 6–12 weeks, off-site",
    "On-site assembly — the structure is erected in 3–5 days, and the weather-protected envelope in 6–10 weeks",
    "Interior finishes and systems installation",
    "Handover with full documentation and a 3-year structural warranty",
  ],

  includes: [
    "Full timber structure, manufactured in our factory",
    "Insulation made from natural materials (wood fibre, hemp, sheep's wool)",
    "Exterior cladding and roofing",
    "Triple-glazed windows and external doors",
    "Interior finishes — floors, walls, ceilings",
    "Kitchen and bathroom installations",
    "Electrical and plumbing rough-in",
    "Transport and placement on site, with or without crane",
    "3-year structural warranty",
  ],

  excludes: [
    "Land and site preparation",
    "Foundation works (quoted separately for each site)",
    "Utility connections — electricity, water, sewage",
    "Building permit (we assist — see Permits & Legal)",
    "Interior furniture and appliances",
  ],

  relatedProjects: [
    {
      imageSrc: "https://img.soletahomes.com/classic-related-built-01-1456x971-3x2.webp",
      imageAlt: "Built Classic Soleta residence exterior",
      title:    "Soleta Classic Casa Almara",
      location: "Europe",
      category: "Private Residence",
      href:     "/built-projects/private-residences",
    },
    {
      imageSrc: "https://img.soletahomes.com/classic-related-built-02-1456x971-3x2.webp",
      imageAlt: "Built Classic Soleta home in a forest setting",
      title:    "Soleta Classic Casa Virelia",
      location: "Europe",
      category: "Private Residence",
      href:     "/built-projects/private-residences",
    },
  ],

  faq: [
    {
      question: "Can I extend the Classic after it is built?",
      answer:
        "Yes. The Soleta Exoskeleton system is designed for modular extensions. You can add new rooms, a covered terrace, or a studio wing at any time — without demolishing or disturbing the existing structure.",
    },
    {
      question: "How long does the whole process take?",
      answer:
        "From signed contract to moving in: typically 3–6 months. Factory production takes 6–12 weeks. On-site assembly takes 6–10 weeks. Permits vary by municipality — we guide you through the entire process.",
    },
    {
      question: "Does the price include the foundation?",
      answer:
        "Foundation works are quoted separately, as they depend on your specific site. We recommend and work both with ground screw (KSF) foundations — fast, low-impact, and earthquake-resilient — and with concrete slab foundations. The final choice belongs to the structural engineer.",
    },
    {
      question: "Can Soleta Classic models operate as ZeroEnergy homes?",
      answer:
        "Yes. Soleta Classic homes can be designed for the ZeroEnergy upgrade — solar, geothermal, or micro-hydro systems can be integrated from the design stage. They can also be added later.",
    },
    {
      question: "Is this a permanent home or a holiday home?",
      answer:
        "Both. Classic meets all European building standards for permanent residence. It is equally popular as a full-time family home and as a high-quality holiday home.",
    },
  ],

  relatedHref:  "/collection",
  relatedLabel: "View all collections",
};

/* ═══════════════════════════════════════════════════════════════════════════ */
/*  SIGNATURE                                                                  */
/* ═══════════════════════════════════════════════════════════════════════════ */

export const signatureModel: HomeModel = {
  slug:       "signature",
  eyebrow:    "Signature Homes",
  heading:    "Architecture that\ndefines its landscape.",
  subheading:
    "For landmark sites and clients who want something genuinely distinct. Every Signature home is a one-of-a-kind collaboration.",
  badge: "Bespoke · Premium",

  heroImageSrc:    "https://img.soletahomes.com/signature-hero-2975x1190-16x9.webp",
  heroImageAlt:    "Soleta Signature timber residence in a natural landscape",
  heroAspectRatio: "2975 / 1190",
  // Mobile: override panoramic aspect-ratio with usable height; preserve right-side framing.
  heroMobileHeight:         "clamp(220px, 52vw, 340px)",
  heroMobileObjectPosition: "75% center",

  priceDisplay: "on-request",

  description: [
    "The Signature collection exists for projects where the ordinary is not an option. These are homes designed from first principles — shaped by the specific character of the site, the client's way of living, and a commitment to architectural integrity that goes beyond style.",
    "Signature homes are fully custom. We begin with an extended discovery process — studying the land, the light, the views, and the brief — before a single line is drawn. The result is architecture that could only exist in that exact place.",
    "Materials are selected for longevity and authenticity. Exposed glulam structure, hand-selected timber cladding, bespoke glazing systems, and natural stone are combined to create spaces that improve with age.",
  ],

  audience: [
    "Clients with exceptional or architecturally significant sites",
    "Projects that require a distinct architectural identity — not a catalogue home",
    "Design-led clients who want full creative involvement in the outcome",
    "Private clients and developers commissioning a landmark residence",
  ],

  differentiators: [
    {
      title: "No standard plans",
      body:  "Every Signature home begins from first principles. The massing, orientation, spatial sequence, and material choices are determined entirely by the site and the brief — not by a template.",
    },
    {
      title: "Exposed glulam structure",
      body:  "The timber frame is not hidden — it is the architecture. Structural members are hand-selected and integrated as spatial and visual elements throughout the home.",
    },
    {
      title: "Bespoke material selection",
      body:  "Timber species, cladding profiles, stone, glazing systems, and hardware are all specified for the individual project. Nothing comes from a standard menu.",
    },
    {
      title: "Extended site analysis",
      body:  "We study the land, the light, the seasonal conditions, and the views before a line is drawn. The result is architecture that belongs to its place — not a home that has simply been placed on a site.",
    },
  ],

  specs: [
    { label: "Design",       value: "Fully custom — no standard plans" },
    { label: "Structure",    value: "Exposed glulam post & beam" },
    { label: "Cladding",     value: "Bespoke — timber, stone, metal, or composite" },
    { label: "Glazing",      value: "Custom triple-glazed systems" },
    { label: "Energy class", value: "A+ standard · Passive House on request" },
    { label: "Lifespan",     value: "100+ years" },
  ],

  gallery: [
    {
      src: "https://img.soletahomes.com/signature-gallery-exterior-01-1800x943.webp",
      alt: "Soleta Signature exterior with timber structure and wide glazing",
    },
    {
      src: "https://img.soletahomes.com/signature-gallery-interior-02-v2-1800x1013.webp",
      alt: "Soleta Signature interior with warm timber structure and natural light",
    },
    {
      src: "https://img.soletahomes.com/signature-gallery-detail-03-1536x1024.webp",
      alt: "Soleta Signature architectural detail with timber, stone and glass",
    },
    {
      src: "https://img.soletahomes.com/signature-gallery-bathroom-04-1122x1402.webp",
      alt: "Soleta Signature bathroom with natural finishes",
    },
    {
      src: "https://img.soletahomes.com/signature-gallery-exterior-05-1672x941.webp",
      alt: "Soleta Signature exterior from a second architectural angle",
    },
    {
      src: "https://img.soletahomes.com/signature-gallery-detail-06-1672x941.webp",
      alt: "Soleta Signature timber and glazing detail",
    },
    {
      src: "https://img.soletahomes.com/signature-gallery-detail-07-1448x1086.webp",
      alt: "Soleta Signature material and architectural detail",
    },
    {
      src: "https://img.soletahomes.com/signature-gallery-detail-08-1122x1402.webp",
      alt: "Soleta Signature vertical interior detail with natural finishes",
    },
    {
      src: "https://img.soletahomes.com/signature-gallery-detail-09-1672x941.webp",
      alt: "Soleta Signature exterior and material detail",
    },
    {
      src: "https://img.soletahomes.com/signature-gallery-detail-10-1448x1086.webp",
      alt: "Soleta Signature interior detail with warm timber surfaces",
    },
  ],
  floorPlans: [],  // No assets — floor plan section omitted

  variants: [
    { name: "Soleta Signature\nAltavira", area: "125.7 m²", bedrooms: "3 bedrooms · 3 bathrooms · 2 levels", price: "On request" },
    { name: "Soleta Signature\nAurora", area: "130 m²", bedrooms: "3 bedrooms · 2 bathrooms + separate WC · 2 levels", price: "On request" },
    { name: "Soleta Signature\nBravelle", area: "144 m²", bedrooms: "3 bedrooms · 3 bathrooms + separate WC · 2 levels", price: "On request" },
  ],

  customizable: [
    "Site-specific massing, orientation, and sectional profile",
    "All structural dimensions, spans, and ceiling heights",
    "Cladding system — timber, stone, metal, composite, or combinations",
    "Glazing configuration — custom formats, pivot systems, corner glazing",
    "Interior spatial sequence and material palette",
    "Integration of volumes for pool, spa, garage, or ancillary studio",
    "ZeroEnergy and Passive House energy systems",
  ],

  deliverySummary: [
    "Extended brief and site analysis — land, light, views, planning context",
    "Concept design and client review — alternatives presented, not a single fixed option",
    "Design development and planning permission submission (managed by Soleta)",
    "Engineering, structural calculations, and full construction documentation",
    "Factory manufacturing of all timber elements — 8–12 weeks",
    "On-site assembly, finishing, and commissioning",
    "Handover with full documentation and 10-year structural warranty, subject to standard maintenance terms",
  ],

  includes: [
    "Extended site and brief analysis",
    "Full architectural design service",
    "Custom engineering and structural calculations",
    "Planning permission support",
    "Factory manufacturing of all timber elements",
    "On-site assembly and supervision",
    "Interior design coordination (optional)",
    "10-year structural warranty (subject to standard maintenance terms)",
  ],

  excludes: [
    "Land acquisition",
    "Site preparation and groundworks",
    "Utility connections",
    "Interior furniture",
  ],

  relatedProjects: [
    {
      imageSrc: "https://img.soletahomes.com/signature-related-built-01-3x2.webp",
      imageAlt: "Built Soleta Signature residence exterior",
      title:    "Soleta Signature Casa Altavira",
      location: "Europe",
      category: "Private Residence",
      href:     "/built-projects/private-residences",
    },
    {
      imageSrc: "https://img.soletahomes.com/signature-related-built-02-3x2.webp",
      imageAlt: "Built Soleta Signature home in a natural setting",
      title:    "Soleta Signature Casa Montevera",
      location: "Europe",
      category: "Private Residence",
      href:     "/built-projects/private-residences",
    },
  ],

  faq: [
    {
      question: "Can I bring my own architect's design to a Signature project?",
      answer:
        "Yes. Signature projects accommodate both Soleta-led design and externally authored briefs. If you have already worked with an architect and have drawings or a developed concept, we review, engineer and manufacture it within the Soleta structural system. Design authorship remains yours.",
    },
    {
      question: "What is the minimum budget for a Signature home?",
      answer:
        "Because every Signature home is designed from first principles, the budget depends on site, scale, and material selection — it is not a fixed figure. As a general orientation, projects start from €250,000 for the building (excluding land, foundation, and site works). We discuss your specific budget and feasibility in the first consultation, with no obligation.",
    },
    {
      question: "Can we specify our own materials?",
      answer:
        "Yes. We work with a curated palette of premium materials and can source specific materials on request. All selections are reviewed from the perspective of durability, sustainability, and compatibility with our construction system.",
    },
  ],

  relatedHref:  "/collection",
  relatedLabel: "View all collections",
};

/* ═══════════════════════════════════════════════════════════════════════════ */
/*  HOLIDAY & RETREAT                                                          */
/* ═══════════════════════════════════════════════════════════════════════════ */

export const holidayRetreatModel: HomeModel = {
  slug:       "holiday-retreat",
  eyebrow:    "Holiday & Retreat Homes",
  heading:    "A second home that\nfeels like a first escape.",
  subheading:
    "Compact, calm architecture designed for rest, nature, and an authentic connection to the landscape.",
  badge: "1–3 bedrooms",

  heroImageSrc:    "https://img.soletahomes.com/retreat_hero_01_3000x1045.webp",
  heroImageAlt:    "A Soleta Holiday & Retreat home in a natural setting",
  heroAspectRatio: "3000 / 1045",
  heroMobileHeight:         "clamp(220px, 52vw, 340px)",
  heroMobileObjectPosition: "center center",

  priceDisplay: "on-request",

  description: [
    "The Soleta Holiday & Retreat collection is designed for one purpose: to make arrival feel like relief. Compact, thoughtfully planned spaces that maximise natural light, connection to the outdoors, and the quality of quiet.",
    "These homes can also be built for challenging sites — sloping terrain, plots near water, forest settings, and more. The option of ground screw foundations disturbs the land very little and allows the house to be moved if circumstances change.",
    "Holiday homes can also generate income. We advise on configurations optimised for tourism — including separate entrance options, outdoor shower and sauna layouts, and ZeroEnergy systems that make off-grid operation viable.",
  ],

  audience: [
    "Second home owners seeking calm, low-maintenance architecture in nature",
    "Holiday rental investors wanting high-quality short-term accommodation",
    "Clients with remote or sensitive sites requiring minimal ground disturbance",
    "Anyone who values a well-designed home in a quieter, wilder setting",
  ],

  differentiators: [
    {
      title: "Also designed for challenging terrain",
      body:  "Ground screw foundations work on slopes, rocky ground, and sites near wetland areas, where conventional foundations are problematic or require significant earthworks.",
    },
    {
      title: "Relocatable",
      body:  "Homes built on ground screws can be dismantled and moved to a new site — particularly useful for plots with temporary planning permission or clients whose circumstances may change.",
    },
    {
      title: "Off-grid capable",
      body:  "Solar systems, battery storage, and rainwater harvesting make independent operation possible even in locations without reliable grid access.",
    },
    {
      title: "Short build time",
      body:  "From signed contract to full completion with keys in hand, in 3–4 months. The structure is erected in a matter of days. No prolonged site disturbance in sensitive or remote landscapes.",
    },
  ],

  specs: [
    { label: "Size range",  value: "24 m² – 95 m²" },
    { label: "Bedrooms",    value: "1 to 3" },
    { label: "Foundation",  value: "Ground screws — relocatable" },
    { label: "Off-grid",    value: "ZeroEnergy option available" },
    { label: "Build time",  value: "3–4 months from contract" },
    { label: "Lifespan",    value: "80+ years" },
  ],

  gallery: [
    {
      src: "https://img.soletahomes.com/retreat-gallery-01-1800x1200.webp",
      alt: "Holiday & Retreat home exterior — natural setting",
    },
    {
      src: "https://img.soletahomes.com/retreat-gallery-02-1800x1200.webp",
      alt: "Holiday & Retreat home exterior — facade and terrace",
    },
    {
      src: "https://img.soletahomes.com/retreat-gallery-03-1800x1200.webp",
      alt: "Holiday & Retreat home exterior — landscape view",
    },
    {
      src: "https://img.soletahomes.com/retreat-gallery-04-1800x1200.webp",
      alt: "Holiday & Retreat home interior — living space with natural light",
    },
    {
      src: "https://img.soletahomes.com/retreat-gallery-05-1800x1200.webp",
      alt: "Holiday & Retreat home exterior — terrace and surroundings",
    },
    {
      src: "https://img.soletahomes.com/retreat-gallery-06-1800x1200.webp",
      alt: "Holiday & Retreat home interior — open plan with timber finishes",
    },
    {
      src: "https://img.soletahomes.com/retreat-gallery-07-1800x1200.webp",
      alt: "Holiday & Retreat home exterior — garden and approach",
    },
    {
      src: "https://img.soletahomes.com/retreat-gallery-08-1800x1200.webp",
      alt: "Holiday & Retreat home interior — bedroom with natural materials",
    },
    {
      src: "https://img.soletahomes.com/retreat-gallery-09-1800x1200.webp",
      alt: "Holiday & Retreat home interior — detail with warm timber surfaces",
    },
    {
      src: "https://img.soletahomes.com/retreat-gallery-10-1800x1200.webp",
      alt: "Holiday & Retreat home exterior — architectural detail",
    },
    {
      src: "https://img.soletahomes.com/retreat-gallery-11-1800x1200.webp",
      alt: "Holiday & Retreat home — view from site",
    },
  ],
  floorPlans: [],  // No assets — floor plan section omitted

  variants: [
    { name: "Soleta Holiday\nCasa Avelon", area: "24 m²", bedrooms: "1 bedroom",    price: "From €X" },
    { name: "Soleta Holiday\nCasa Almora", area: "48 m²", bedrooms: "1–2 bedrooms", price: "From €X" },
    { name: "Soleta Holiday\nCasa Elara",  area: "72 m²", bedrooms: "2–3 bedrooms", price: "From €X" },
    { name: "Soleta Holiday\nCasa Norvia", area: "95 m²", bedrooms: "3 bedrooms",   price: "From €X" },
  ],

  customizable: [
    "Number of bedrooms and sleeping configuration",
    "Terrace orientation and size — to maximise views or ensure privacy",
    "Sauna, outdoor shower, and wood-fired hot tub (optional add-ons)",
    "Off-grid system specification — solar, batteries, rainwater harvesting",
    "Exterior cladding finish — natural timber or painted timber",
    "Interior finish level — from base specification to full turnkey",
  ],

  deliverySummary: [
    "Site consultation — terrain, access, orientation, and planning constraints are reviewed",
    "Design and specification — a compact, site-specific layout developed for your brief",
    "Where possible and legally permitted, Soleta provides all necessary support for preparing the permitting documentation",
    "Factory manufacturing — 4–6 weeks for all structural elements",
    "Ground screw installation and on-site structural assembly — 1–2 weeks",
    "Handover with documentation and a 3-year structural warranty",
  ],

  includes: [
    "Full exoskeleton in engineered timber",
    "Insulation with natural materials and a weather-protected envelope",
    "All exterior finishes",
    "Windows, external doors, and terrace",
    "Bathroom and compact kitchen",
    "Electrical and plumbing rough-in",
    "Transport and, optionally, installation of the ground screw foundation",
    "3-year structural warranty",
  ],

  excludes: [
    "Utility connections (off-grid systems quoted separately)",
    "Support for preparing building permit documentation",
    "Interior furniture",
    "Sauna and outdoor shower (optional add-ons)",
  ],

  relatedProjects: [
    {
      imageSrc: "https://img.soletahomes.com/retreat-related-built-1-1456x971.webp",
      imageAlt: "House Life — built Holiday & Retreat home",
      title:    "Soleta Holiday Casa Avelon",
      location: "Europe",
      category: "Holiday Home",
      year:     2024,
      href:     "/built-projects/holiday-homes",
    },
    {
      imageSrc: "https://img.soletahomes.com/retreat-related-built-2-1456x971.webp",
      imageAlt: "Forest Retreat House — built Holiday & Retreat home",
      title:    "Soleta Holiday Casa Almora",
      location: "Europe",
      category: "Holiday Home",
      href:     "/built-projects/holiday-homes",
    },
  ],

  faq: [
    {
      question: "Can I use this home as a rental property?",
      answer:
        "Yes. We advise on layouts optimised for short-term rental. Many clients use their Holiday & Retreat home as a personal escape and rent it out when not using it — the ZeroEnergy option and ground screw foundation make this model particularly attractive for remote locations.",
    },
    {
      question: "Can the home be moved to a different site?",
      answer:
        "Homes built on ground screw foundations can be relocated. This is one of the advantages of the Soleta system — particularly useful for plots with temporary permits or clients whose circumstances may change.",
    },
    {
      question: "Do these models meet permitting requirements for use as a holiday home?",
      answer:
        "Yes — all Soleta homes meet European building regulations for both permanent residence and holiday use. Optionally, we provide technical support for all permit applications and can advise on local planning constraints before you make a decision.",
    },
  ],

  relatedHref:  "/collection",
  relatedLabel: "View all collections",
};

/* ── Aggregate export ──────────────────────────────────────────────────────── */

export const allModels = [
  classicModel,
  signatureModel,
  holidayRetreatModel,
];
