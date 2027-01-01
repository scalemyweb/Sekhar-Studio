import { images, type SiteImage } from "./images";

export type ProjectCategory = (typeof projectCategories)[number];
export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  type: string;
  location: string;
  summary: string;
  objectives: string[];
  scope: { title: string; text: string }[];
  cover: SiteImage;
  gallery: SiteImage[];
  beforeAfter?: { before: SiteImage; after: SiteImage };
  phases?: { label: string; title: string; text: string; image: SiteImage }[];
  facts: { label: string; value: string }[];
  services: string[];
};

export const projectCategories = ["Residential", "Renovation", "Retail", "Commercial"] as const;

export const projects: Project[] = [
  {
    slug: "varthur-sanctuary-apartment",
    title: "The Varthur Sanctuary Apartment",
    category: "Residential",
    type: "Turnkey 3BHK",
    location: "Bengaluru East",
    summary:
      "A full turnkey interior that turns a bare concrete shell into a calm, layered family home with custom veneer millwork and concealed services.",
    objectives: [
      "Warm, quiet family living spaces",
      "Generous concealed storage",
      "Hide ducting and wiring cleanly",
    ],
    scope: [
      {
        title: "Full interior design",
        text: "Layouts, finishes and furniture for every room.",
      },
      {
        title: "Custom millwork",
        text: "Veneer wardrobes, TV wall and fluted panelling.",
      },
      {
        title: "Services concealment",
        text: "False ceilings that hide ducting and wiring.",
      },
    ],
    cover: images.apartmentAfter,
    gallery: [images.apartmentAfter, images.caneLiving],
    beforeAfter: {
      before: images.rawApartmentShell,
      after: images.apartmentAfter,
    },
    facts: [
      {
        label: "Carpet area",
        value: "2,150 sq.ft",
      },
      {
        label: "Timeline",
        value: "58 days",
      },
      {
        label: "Scope",
        value: "Turnkey + millwork",
      },
    ],
    services: ["residential-interior-design", "project-management"],
  },
  {
    slug: "indiranagar-villa-retrofit",
    title: "Indiranagar 1980s Villa Retrofit",
    category: "Renovation",
    type: "Heritage revival",
    location: "Central Bengaluru",
    summary:
      "A structural and services overhaul that opens up a closed 1980s plan, adds an ergonomic modular kitchen and keeps the home's traditional courtyards.",
    objectives: [
      "Open up a closed layout safely",
      "Modernise kitchen and services",
      "Retain the courtyard character",
    ],
    scope: [
      {
        title: "Structural changes",
        text: "Load-bearing walls replaced with engineered frames.",
      },
      {
        title: "Plumbing & electrical",
        text: "Complete rewiring and re-piping.",
      },
      {
        title: "Modular kitchen",
        text: "New layout with tall pantry storage.",
      },
    ],
    cover: images.kitchenAfter,
    gallery: [images.kitchenAfter, images.heritageBungalow],
    beforeAfter: {
      before: images.kitchenBefore,
      after: images.kitchenAfter,
    },
    facts: [
      {
        label: "Built-up area",
        value: "3,400 sq.ft",
      },
      {
        label: "Timeline",
        value: "75 days",
      },
      {
        label: "Scope",
        value: "Civil & services retrofit",
      },
    ],
    services: ["home-renovation", "2d-technical-drawings", "project-management"],
  },
  {
    slug: "aura-lifestyle-flagship-store",
    title: "Aura Lifestyle Flagship Store",
    category: "Retail",
    type: "Flagship retail",
    location: "Koramangala, Bengaluru",
    summary:
      "Retail zoning, customer-flow planning, fire-retardant joinery and focused lighting for a busy lifestyle store with easy-to-shop displays.",
    objectives: [
      "Guide customers through the full range",
      "Highlight hero products",
      "Durable fixtures for high footfall",
    ],
    scope: [
      {
        title: "Customer flow",
        text: "Entry, browsing and billing zones planned for comfort.",
      },
      {
        title: "Display joinery",
        text: "Sculpted plinths and fire-retardant fixtures.",
      },
      {
        title: "Lighting",
        text: "Warm accent lighting to highlight products.",
      },
    ],
    cover: images.flagshipStore,
    gallery: [images.flagshipStore, images.fashionBoutique],
    beforeAfter: {
      before: images.retailShellBefore,
      after: images.flagshipStore,
    },
    facts: [
      {
        label: "Area",
        value: "1,800 sq.ft",
      },
      {
        label: "Timeline",
        value: "38 days",
      },
      {
        label: "Scope",
        value: "Retail fit-out",
      },
    ],
    services: ["retail-interior-design", "project-management"],
  },
  {
    slug: "sobha-dream-acres-kitchen",
    title: "Sobha Dream Acres Kitchen Suite",
    category: "Residential",
    type: "Modular kitchen",
    location: "Panathur, Bengaluru",
    summary:
      "A reconfigured L-shaped kitchen with soft-close hardware, pull-out pantries, an integrated sink and two zones of lighting.",
    objectives: [
      "More storage within the same footprint",
      "Easy-clean surfaces",
      "Better task lighting",
    ],
    scope: [
      {
        title: "Kitchen layout",
        text: "L-shaped plan with a breakfast island.",
      },
      {
        title: "Hardware",
        text: "Soft-close drawers and tandem pantry units.",
      },
      {
        title: "Lighting",
        text: "Under-cabinet task and ambient lighting.",
      },
    ],
    cover: images.kitchenIslandAfter,
    gallery: [images.kitchenIslandAfter, images.modularKitchenDining],
    beforeAfter: {
      before: images.kitchenShellBefore,
      after: images.kitchenIslandAfter,
    },
    facts: [
      {
        label: "Home size",
        value: "1,420 sq.ft",
      },
      {
        label: "Timeline",
        value: "26 days",
      },
      {
        label: "Scope",
        value: "Modular joinery",
      },
    ],
    services: ["residential-interior-design", "3d-visualization"],
  },
  {
    slug: "hebbal-penthouse",
    title: "The Hebbal Penthouse",
    category: "Residential",
    type: "4BHK bespoke living",
    location: "North Bengaluru",
    summary:
      "A complete turnkey journey that turns a large, raw penthouse into a comfortable home for a multi-generational family.",
    objectives: [
      "A master suite with dressing area",
      "Separate wet and dry kitchens",
      "Layered lighting and acoustic comfort",
    ],
    scope: [
      {
        title: "Room reconfiguration",
        text: "Two secondary bedrooms combined into a master suite.",
      },
      {
        title: "Wet & dry kitchen",
        text: "Dual cooking zones with strong extraction.",
      },
      {
        title: "Lighting design",
        text: "Dimmable warm coves and accent lighting.",
      },
      {
        title: "Acoustic panelling",
        text: "Sound-dampening panels behind the media wall.",
      },
    ],
    cover: images.penthouseSkyline,
    gallery: [images.penthouseSkyline, images.panoramicInterior, images.masterBedroom],
    phases: [
      {
        label: "Phase 01",
        title: "2D layout",
        text: "Reworked entry flow and mapped electrical and plumbing routes.",
        image: images.blueprint,
      },
      {
        label: "Phase 02",
        title: "3D study",
        text: "Materials and lighting previewed before ordering.",
        image: images.render3d,
      },
      {
        label: "Phase 03",
        title: "Custom millwork",
        text: "Off-site fabrication with on-site veneer matching.",
        image: images.joineryWorkshop,
      },
      {
        label: "Phase 04",
        title: "Handover",
        text: "Snag checks, deep cleaning and key handover.",
        image: images.masterBedroom,
      },
    ],
    facts: [
      {
        label: "Configuration",
        value: "4BHK penthouse",
      },
      {
        label: "Location",
        value: "North Bengaluru",
      },
      {
        label: "Scope",
        value: "Turnkey",
      },
    ],
    services: [
      "residential-interior-design",
      "space-planning",
      "2d-technical-drawings",
      "3d-visualization",
      "project-management",
    ],
  },
  {
    slug: "contemporary-villa-bengaluru",
    title: "Contemporary Villa Living",
    category: "Residential",
    type: "Full interior",
    location: "Bengaluru",
    summary:
      "Space planning, custom solid-wood joinery, a quiet living lounge and energy-efficient mood lighting for a family villa.",
    objectives: [
      "Bright, open living spaces",
      "Warm natural materials",
      "Efficient, dimmable lighting",
    ],
    scope: [
      {
        title: "Space planning",
        text: "Open living and dining around a double-height volume.",
      },
      {
        title: "Joinery",
        text: "Solid wood staircase and storage walls.",
      },
      {
        title: "Lighting",
        text: "Cove and accent lighting with dimming.",
      },
    ],
    cover: images.villaDoubleHeight,
    gallery: [images.villaDoubleHeight, images.heroLiving],
    facts: [
      {
        label: "Area",
        value: "3,200 sq.ft",
      },
      {
        label: "Timeline",
        value: "55 days",
      },
      {
        label: "Scope",
        value: "Full interior",
      },
    ],
    services: ["residential-interior-design", "3d-visualization"],
  },
  {
    slug: "boutique-cafe-hyderabad",
    title: "Minimalist Boutique Café",
    category: "Commercial",
    type: "Hospitality",
    location: "Hyderabad",
    summary:
      "A café planned for smooth guest flow and good acoustics, with natural textures that feel warm and are easy to keep clean.",
    objectives: ["Comfortable seating density", "Lower noise levels", "Durable, hygienic surfaces"],
    scope: [
      {
        title: "Guest flow",
        text: "Queue, counter and seating zones planned together.",
      },
      {
        title: "Acoustics",
        text: "Brick and textured finishes to soften sound.",
      },
      {
        title: "Counter design",
        text: "A terrazzo brew bar with service storage.",
      },
    ],
    cover: images.boutiqueCafe,
    gallery: [images.boutiqueCafe],
    facts: [
      {
        label: "Area",
        value: "1,850 sq.ft",
      },
      {
        label: "Timeline",
        value: "35 days",
      },
      {
        label: "Scope",
        value: "Commercial fit-out",
      },
    ],
    services: ["commercial-interior-design", "project-management"],
  },
  {
    slug: "heritage-penthouse-renovation",
    title: "Heritage Penthouse Renovation",
    category: "Renovation",
    type: "Restoration",
    location: "Bengaluru",
    summary:
      "A full civil rework and open plan that brings treasured family heirlooms, including carved teak columns, into a modern home.",
    objectives: [
      "Open, connected living spaces",
      "New plumbing throughout",
      "Celebrate family heirlooms",
    ],
    scope: [
      {
        title: "Civil rework",
        text: "Walls removed and the plan reconfigured.",
      },
      {
        title: "Plumbing",
        text: "Complete re-piping of wet areas.",
      },
      {
        title: "Heritage integration",
        text: "Carved teak columns restored and featured.",
      },
    ],
    cover: images.heritagePenthouse,
    gallery: [images.heritagePenthouse, images.luxuryLiving],
    facts: [
      {
        label: "Area",
        value: "4,100 sq.ft",
      },
      {
        label: "Timeline",
        value: "70 days",
      },
      {
        label: "Scope",
        value: "Civil renovation",
      },
    ],
    services: ["home-renovation", "project-management"],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsByCategory(category?: ProjectCategory) {
  return category ? projects.filter((project) => project.category === category) : projects;
}
