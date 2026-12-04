import type { HeroProps }            from "@/components/sections/Hero";
import type { CardGridProps }        from "@/components/sections/CardGrid";
import type { ProjectGridProps }     from "@/components/sections/ProjectGrid";
import type { CtaBandProps }         from "@/components/sections/CtaBand";
import type { FeatureSplitProps }    from "@/components/sections/FeatureSplit";
import type { ValuesGridProps }      from "@/components/sections/ValuesGrid";
import type { ProcessTimelineProps } from "@/components/sections/ProcessTimeline";
import type { FaqPreviewProps }      from "@/components/sections/FaqPreview";

/* ── 1. Hero ──────────────────────────────────────────────────────────────── */
export const homeHero: HeroProps = {
  eyebrow:     "Soleta Homes",
  heading:     "The house should fit your life.\nNot the other way around.",
  subtext:
    "Some Soleta homes begin with a model. Others begin with the land. Both begin with the same question: how do you want to live? The answer shapes the rooms, the light, and every decision from the first sketch to delivery.",
  primaryCta:   { label: "Explore the Collection", href: "/collection" },
  imageSrc:       "https://img.soletahomes.com/newHERO_soletahomes_3000x1350.webp",
  imageSrcMobile: "https://img.soletahomes.com/newHERO_mobil_soletahomes_1080x1350.webp",
  imageAlt:
    "A Soleta post-and-beam timber home set into a wooded hillside, its angled roof and structural frame open to the surrounding landscape",
  compactHeading: true,
};

/* ── 2. Proof strip ───────────────────────────────────────────────────────── */
export const homeProofStrip = {
  items: [
    "Your life before the layout",
    "Natural materials with a structural role",
    "Energy planned from the start",
    "Design through delivery",
  ],
};

/* ── 2b. Authority strip ──────────────────────────────────────────────────── */
export const homeAuthorityStrip = {
  text: "Founded in 2011 · Engineered & manufactured in Romania · Built across Europe · Post-and-beam timber architecture",
};

/* ── 2c. Why clients choose Soleta ────────────────────────────────────────── */
export const homeWhyChooseUs: ValuesGridProps = {
  eyebrow: "Why clients choose Soleta",
  heading: "What sets the process apart",
  items: [
    {
      title: "Architectural clarity",
      body: "Homes are designed as complete architectural objects, not generic catalogue houses.",
    },
    {
      title: "Integrated engineering",
      body: "Design, structure and production logic are developed together from the beginning.",
    },
    {
      title: "Controlled timber manufacturing",
      body: "The timber system is prepared with precision before arriving on site.",
    },
    {
      title: "International project experience",
      body: "Soleta supports private clients and selected projects beyond Romania.",
    },
  ],
};

/* ── 2d. SoletaHousePlans bridge ──────────────────────────────────────────── */
export const homeHousePlansBridge = {
  eyebrow:  "Models & EasyKit",
  heading:  "Looking for EasyKit options, plan packages or project package guidance?",
  body:     "SoletaHousePlans is the official Soleta platform for EasyKit packages, house plans, package guidance and project enquiries.",
  cta:      { label: "Explore SoletaHousePlans", href: "https://soletahouseplans.com/" },
};

/* ── 3. Manifesto ─────────────────────────────────────────────────────────── */
export const homeManifesto: FeatureSplitProps = {
  eyebrow:       "Our View",
  heading:       "Wooden architecture is not a trend.\nIt is a decision.",
  body:
    "A decision about how a home feels, how it performs over time, and how naturally it belongs to its setting. For us, timber is not a style applied at the end. It shapes the architecture from the beginning.",
  cta:           { label: "Our architecture & design", href: "/architecture" },
  imageSrc:      "https://img.soletahomes.com/sh-home-our-view-02-1699X2000-4x5.webp",
  imageAlt:      "Interior Soleta home",
  imagePosition: "right",
  theme:         "warm",
};

/* ── 4. Collection preview ────────────────────────────────────────────────── */
export const homeCollection: CardGridProps = {
  eyebrow: "Start Here",
  heading: "Choose the path that fits your life best",
  body:
    "Some projects begin with a clearly defined direction. Others begin with land, a feeling, or a particular way of living. The Collection helps you identify the most natural starting point.",
  cards: [
    {
      imageSrc: "https://img.soletahomes.com/sh-home-start-here-signature-09-800x533-3x2.webp",
      imageAlt: "Signature Homes",
      eyebrow:  "Signature",
      title:    "Soleta Signature",
      body:     "Architecture with a stronger character for exceptional sites and for people who want a home with a more distinctive architectural identity.",
      href:     "/collection/signature",
      cta:      "View collection",
    },
    {
      imageSrc: "https://img.soletahomes.com/sh-home-start-here-classic-10-800x533-3x2.webp",
      imageAlt: "Classic Soleta Homes",
      eyebrow:  "Classic",
      title:    "Classic Soleta Homes",
      body:     "Timeless proportions, natural materials, and generous living spaces for the permanent family home.",
      href:     "/collection/classic",
      cta:      "View collection",
    },
    {
      imageSrc: "https://img.soletahomes.com/sh-home-start-here-retreat-11-800x533-3x2.webp",
      imageAlt: "Holiday & Retreat Homes",
      eyebrow:  "Retreat",
      title:    "Holiday & Retreat Homes",
      body:     "Compact, calm architecture designed for rest, nature, and a very close relationship with the landscape.",
      href:     "/collection/holiday-retreat",
      cta:      "View collection",
    },
  ],
  cta:          { label: "Explore the Collection", href: "/collection" },
  theme:        "warm",
  columns:      2,
  fullCardLink: true,
};

/* ── 5. Why Timber ────────────────────────────────────────────────────────── */
export const homeValues: ValuesGridProps = {
  eyebrow:  "Why Timber",
  heading:  "Why more and more people choose\nto live in timber homes",
  body:     "The material shapes the architecture, the experience, and the performance of the home — from the first day to the last.",
  theme:    "light",
  columns:  2,
  items: [
    {
      title: "Calm, natural interiors",
      body:
        "Timber creates interiors with a warmth and quiet that synthetic materials cannot replicate. Every surface — structure, wall, ceiling — contributes to a sense of calm that improves over time.",
    },
    {
      title: "Precision before the site",
      body:
        "Structural elements are manufactured in controlled conditions before arriving on site. This reduces waste, increases precision, and makes the building process shorter and less intrusive.",
    },
    {
      title: "Energy-conscious from the start",
      body:
        "Soleta homes are designed with energy performance in mind from the very first stage — passive orientation, natural insulation, and the possibility of producing at least as much energy as the home consumes.",
    },
    {
      title: "Architecture that lasts",
      body:
        "Engineered timber is stable, mortgageable and designed for the long term. The structure can be extended without demolition as needs change.",
    },
  ],
};

/* ── 6. Built projects preview ────────────────────────────────────────────── */
export const homeProjects: ProjectGridProps = {
  eyebrow:  "Built Work",
  heading:  "Selected projects in real settings",
  body:     "Each project responds differently to land, climate, and daily life — but all reflect the same pursuit of calm architecture, natural materiality, and long-term quality.",
  projects: [
    {
      imageSrc: "https://img.soletahomes.com/sh-home-built-work-Aquarius-04-800x600-4x3.webp",
      imageAlt: "Soleta Bravelle — alpine Signature private residence",
      title:    "Soleta Bravelle",
      location: "Europe",
      category: "Private Residence",
      year:     2023,
      href:     "/built-projects/private-residences/soleta-bravelle",
    },
    {
      imageSrc: "https://img.soletahomes.com/sh-home-built-work-Aurora-05-800x600-4x3.webp",
      imageAlt: "Soleta Valeria — pre-alpine Signature home",
      title:    "Soleta Valeria",
      location: "Europe",
      category: "Private Residence",
      year:     2022,
      href:     "/built-projects/private-residences/soleta-valeria",
    },
    {
      imageSrc: "https://img.soletahomes.com/sh-home-built-work-Life-06-800x600-4x3.webp",
      imageAlt: "House Soleta Verena — holiday home",
      title:    "House Soleta Verena",
      location: "Europe",
      category: "Holiday Home",
      year:     2024,
      href:     "/built-projects/holiday-homes/house-soleta-verena",
    },
  ],
  cta: { label: "Explore Built Projects", href: "/built-projects" },
};

/* ── 7. Who We Work With ──────────────────────────────────────────────────── */
export const homeWhoWeWorkWith = {
  eyebrow: "Who We Work With",
  heading: "Designed for more than one kind of project",
  blocks: [
    {
      title: "Private Residences",
      body:  "Permanent family homes, architect-designed for a specific site and a specific way of living.",
      href:  "/built-projects/private-residences",
      imageSrc: "/images/Aquarius800x600.webp",
      imageAlt: "Soleta Bravelle — a substantial timber-and-glass family residence set against a mountain backdrop",
    },
    {
      title: "Holiday Homes & Retreats",
      body:  "Second homes and seasonal retreats in landscapes where quiet and connection matter.",
      href:  "/built-projects/holiday-homes",
      imageSrc: "/images/Life800x600.webp",
      imageAlt: "A compact post-and-beam retreat with an open timber deck set in a garden landscape",
    },
  ],
  cta: { label: "See all built projects", href: "/built-projects" },
};

/* ── 8. Process preview ───────────────────────────────────────────────────── */
export const homeProcess: ProcessTimelineProps = {
  eyebrow: "How We Work",
  heading: "One process. One point of responsibility.",
  body:    "From the first conversation to design, engineering, construction, and handover, the process stays coordinated around one architectural vision.",
  theme:   "warm",
  stages: [
    {
      title:   "Dream",
      body:    "We visit your site before a single line is drawn. Architecture begins with listening — about your land, how you intend to live, and what the house needs to do for you.",
    },
    {
      title:   "Design & Planning",
      body:    "Options, not a fixed direction. We present alternatives, refine them together with you, and support the preparation of the documentation required for construction approval.",
    },
    {
      title:   "Engineering",
      body:    "Technical decisions are resolved within the design — not added afterwards. Complete construction documentation before the site works begin.",
    },
    {
      title:   "Build",
      body:    "Elements manufactured in the workshop and delivered to site. The structure is erected in 5 to 15 days. The weather-protected envelope is completed in 4 to 10 weeks.",
    },
    {
      title:   "Turnkey Delivery",
      body:    "Keys, full documentation, and aftercare. One point of responsibility from the first conversation to handover.",
    },
  ],
};

export const homeProcessCta = {
  label: "See the Full Process",
  href:  "/process",
};

/* ── 9. Design & Construction bridge ─────────────────────────────────────── */
export const homeDesignBridge = {
  eyebrow: "Design & Construction",
  heading: "Material intelligence, comfort, and long-term performance",
  body:
    "From post-and-beam structure to healthy materials and energy-aware design, every Soleta home is conceived as a complete architectural system — not a collection of add-ons.",
  links: [
    { label: "Post & Beam Construction",  href: "/architecture/post-beam" },
    { label: "Healthy Materials",         href: "/architecture/healthy-materials" },
    { label: "Energy & ZeroEnergy",       href: "/architecture/energy-zeroenergy" },
  ],
};

/* ── 10. FAQ preview ──────────────────────────────────────────────────────── */
export const homeFaq: FaqPreviewProps = {
  eyebrow:  "Questions",
  heading:  "What clients most often ask first",
  theme:    "light",
  columns:  2,
  items: [
    {
      q: "Do you build only from existing models?",
      a: "No. Alongside Classic and Holiday & Retreat, the Soleta Signature path addresses exceptional sites, distinctive briefs, and projects that require a more bespoke architectural response.",
    },
    {
      q: "Can Soleta adapt a home to my land and local regulations?",
      a: "Yes, projects begin with a site visit and a review of local approval requirements. We manage permit and approval applications on your behalf across all the markets we work in.",
    },
    {
      q: "Do you offer turnkey delivery?",
      a: "Yes. Our standard process runs from design through to handover — including engineering, manufacturing, transport, on-site assembly, and final documentation. Foundation works and utility connections are defined separately and may or must, depending on the case, be carried out by other local companies.",
    },
    {
      q: "When should we contact you?",
      a: "As early as possible — ideally before purchasing land. Early conversations help us advise you on site suitability, orientation, planning constraints, and the right collection path for your project.",
    },
  ],
};

export const homeFaqCta = {
  label: "View all frequently asked questions",
  href:  "/faq",
};

/* ── 11. Final CTA band ───────────────────────────────────────────────────── */
export const homeCta: CtaBandProps = {
  heading:      "Begin your Soleta project",
  body:         "Tell us about your land, your priorities, and your timeline — or begin by exploring the collection and built work.",
  primaryCta:   { label: "Request a Private Consultation", href: "/request-private-offer" },
  secondaryCta: { label: "Explore the Collection",  href: "/collection" },
  theme:        "dark",
};

export const homeCtaTextLink = {
  label: "Understand the process",
  href:  "/process",
};
