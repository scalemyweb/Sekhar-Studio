import {
  Armchair,
  Box,
  Building2,
  ClipboardCheck,
  Hammer,
  LayoutGrid,
  PencilRuler,
  Store,
  type LucideIcon,
} from "lucide-react";
import { images, type SiteImage } from "./images";

type TitledText = { title: string; text: string };
export type Service = {
  slug: string;
  code: string;
  title: string;
  short: string;
  tag: string;
  icon: LucideIcon;
  image: SiteImage;
  headline: string;
  overview: string;
  needs: string[];
  deliverables: TitledText[];
  benefits: string[];
  process: TitledText[];
  faqs: { q: string; a: string }[];
  related: string[];
  projects: string[];
};

const standardProcess = [
  {
    title: "Consultation & brief",
    text: "We listen to how you live or work, review the site and agree what success looks like.",
  },
  {
    title: "Layout & design",
    text: "Zoning, layouts and material direction, refined with you until it feels right.",
  },
  {
    title: "Estimate & sign-off",
    text: "An itemised quotation so you know what is included before work begins.",
  },
  {
    title: "Execution & handover",
    text: "Coordinated site work, quality checks at each stage and a clean handover.",
  },
];

export const services: Service[] = [
  {
    slug: "residential-interior-design",
    code: "01",
    title: "Residential Interior Design",
    short:
      "Thoughtful layouts, materials and custom furniture shaped around your family's daily routines.",
    tag: "Homes • Apartments • Villas",
    icon: Armchair,
    image: images.luxuryLiving,
    headline: "Homes designed around the way you actually live",
    overview:
      "From compact apartments to independent villas, we plan layouts, select materials and design custom furniture so every room is comfortable, practical and beautiful — within a budget you are comfortable with.",
    needs: [
      "A new home that needs to feel complete before move-in",
      "Rooms that look good but don't work for daily life",
      "Storage that never seems to be enough",
      "Wanting a cohesive look without overspending",
    ],
    deliverables: [
      {
        title: "Layout planning",
        text: "Furniture layouts and zoning for every room, including Vastu preferences where requested.",
      },
      {
        title: "Material & finish palette",
        text: "Laminates, veneers, stone, fabrics and paint selected and presented together.",
      },
      {
        title: "Custom millwork",
        text: "Wardrobes, TV units, kitchens and storage designed to your measurements.",
      },
      {
        title: "Lighting & ceiling design",
        text: "Ambient, task and accent lighting with false ceiling details.",
      },
    ],
    benefits: [
      "Functional rooms that suit your routines",
      "A consistent look from entrance to bedroom",
      "Clear choices at every budget level",
      "Custom pieces that fit the space exactly",
    ],
    process: standardProcess,
    faqs: [
      {
        q: "Do you work on single rooms or only full homes?",
        a: "Both. We can design a single kitchen or bedroom, or plan the full home in phases.",
      },
      {
        q: "Can we reuse some of our existing furniture?",
        a: "Yes. We plan around pieces you want to keep and design new items to complement them.",
      },
    ],
    related: ["space-planning", "3d-visualization", "project-management"],
    projects: ["varthur-sanctuary-apartment", "hebbal-penthouse", "sobha-dream-acres-kitchen"],
  },
  {
    slug: "home-renovation",
    code: "02",
    title: "Home Renovation",
    short:
      "Practical renovation of ageing apartments and bungalows — from layout changes to new finishes.",
    tag: "Apartments • Bungalows • Heritage",
    icon: Hammer,
    image: images.heritageBungalow,
    headline: "Renovations that respect what exists and fix what doesn't",
    overview:
      "We assess existing conditions first — dampness, wiring, plumbing and structure — then plan design decisions and coordinate execution so the renovation is predictable and the result lasts.",
    needs: [
      "An older home with leaks, dampness or outdated wiring",
      "A layout that no longer suits the family",
      "Kitchens and bathrooms that need a complete refresh",
      "Wanting modern comfort while keeping character",
    ],
    deliverables: [
      {
        title: "Site condition assessment",
        text: "Review of civil, plumbing, electrical and moisture issues before design starts.",
      },
      {
        title: "Renovation scope",
        text: "A clear list of what will be changed, repaired, retained or replaced.",
      },
      {
        title: "Design decisions",
        text: "Layouts, finishes and fixtures chosen to suit the home and budget.",
      },
      {
        title: "Execution coordination",
        text: "Sequencing of masons, plumbers, electricians and carpenters on site.",
      },
    ],
    benefits: [
      "Problems solved at the source, not covered up",
      "A scope you understand before work starts",
      "Fewer surprises during demolition",
      "One team coordinating every trade",
    ],
    process: standardProcess,
    faqs: [
      {
        q: "Can we stay in the house during renovation?",
        a: "It depends on the scope. We plan phases to reduce disruption and advise when moving out is safer.",
      },
      {
        q: "Do you handle structural changes?",
        a: "Yes. Structural work is reviewed with our civil engineering partners at Om Sai Associates before it is planned.",
      },
    ],
    related: ["space-planning", "2d-technical-drawings", "project-management"],
    projects: ["indiranagar-villa-retrofit", "heritage-penthouse-renovation"],
  },
  {
    slug: "retail-interior-design",
    code: "03",
    title: "Retail Interior Design",
    short:
      "Stores that express your brand, guide customer flow and make products easy to discover.",
    tag: "Boutiques • Showrooms",
    icon: Store,
    image: images.fashionBoutique,
    headline: "Retail spaces that welcome customers and sell your story",
    overview:
      "We design stores around customer flow, merchandising and brand expression, while keeping day-to-day store functionality — storage, billing, lighting and maintenance — simple for your team.",
    needs: [
      "Opening a new store or showroom",
      "A store that feels cluttered or confusing",
      "Wanting a stronger brand presence",
      "Making better use of a small retail footprint",
    ],
    deliverables: [
      {
        title: "Customer flow study",
        text: "Entry, browsing paths, trial and billing zones planned for comfort and visibility.",
      },
      {
        title: "Merchandising layout",
        text: "Display fixtures, shelving and focal points tailored to your product range.",
      },
      {
        title: "Brand expression",
        text: "Materials, colour, signage and lighting that reflect your identity.",
      },
      {
        title: "Store functionality",
        text: "Back-of-house storage, cash counter and service access planned in.",
      },
    ],
    benefits: [
      "Easier product discovery",
      "A memorable in-store experience",
      "Practical spaces for staff",
      "Fixtures designed for your products",
    ],
    process: standardProcess,
    faqs: [
      {
        q: "Can you work within mall or landlord fit-out guidelines?",
        a: "Yes. We prepare drawings that follow the landlord's design and approval requirements.",
      },
    ],
    related: ["commercial-interior-design", "3d-visualization", "project-management"],
    projects: ["aura-lifestyle-flagship-store"],
  },
  {
    slug: "commercial-interior-design",
    code: "04",
    title: "Commercial Interior Design",
    short:
      "Offices, cafés and hospitality spaces planned for people, productivity and daily operations.",
    tag: "Offices • Cafés • Clinics",
    icon: Building2,
    image: images.boutiqueCafe,
    headline: "Workplaces and hospitality spaces that work as hard as you do",
    overview:
      "We translate business needs into efficient layouts, balancing space utilisation with comfortable experiences for employees and customers alike.",
    needs: [
      "A new office or café fit-out",
      "Teams outgrowing their current layout",
      "Improving customer experience",
      "Meeting acoustic, lighting and service requirements",
    ],
    deliverables: [
      {
        title: "Business needs brief",
        text: "Headcount, workflows, customer journeys and growth plans captured up front.",
      },
      {
        title: "Space utilisation plan",
        text: "Work zones, meeting rooms, service areas and circulation.",
      },
      {
        title: "Experience design",
        text: "Acoustics, lighting and finishes chosen for comfort and durability.",
      },
      {
        title: "Services coordination",
        text: "Electrical, data, HVAC and fire requirements coordinated with consultants.",
      },
    ],
    benefits: [
      "Better use of rented square footage",
      "Comfortable spaces for staff and visitors",
      "Durable, easy-to-maintain finishes",
      "Layouts that allow future growth",
    ],
    process: standardProcess,
    faqs: [
      {
        q: "Can work happen outside business hours?",
        a: "Yes. For operating premises we can plan night or weekend work to reduce disruption.",
      },
    ],
    related: ["retail-interior-design", "space-planning", "project-management"],
    projects: ["boutique-cafe-hyderabad"],
  },
  {
    slug: "space-planning",
    code: "05",
    title: "Space Planning",
    short: "Zoning, circulation and layout options that make the most of every square foot.",
    tag: "Zoning • Layouts",
    icon: LayoutGrid,
    image: images.penthouseSkyline,
    headline: "The right layout makes every other decision easier",
    overview:
      "Before materials and colours, the plan has to work. We study zoning and circulation, test layout options with you and recommend the most efficient use of space.",
    needs: [
      "Rooms that feel cramped or underused",
      "Combining or splitting rooms",
      "Planning a new property before purchase or possession",
      "Comparing layout alternatives",
    ],
    deliverables: [
      {
        title: "Zoning study",
        text: "Public, private and service zones mapped against your needs.",
      },
      {
        title: "Circulation planning",
        text: "Clear, comfortable movement between rooms and functions.",
      },
      {
        title: "Layout options",
        text: "Two or more alternatives with pros and cons explained.",
      },
      {
        title: "Final furniture plan",
        text: "A dimensioned plan ready for detailed design.",
      },
    ],
    benefits: [
      "More usable space without adding area",
      "Decisions made on paper, not on site",
      "Clear comparison of options",
      "A strong base for the rest of the design",
    ],
    process: standardProcess,
    faqs: [
      {
        q: "Is space planning available as a standalone service?",
        a: "Yes. Many clients start with space planning and continue with full design later.",
      },
    ],
    related: ["2d-technical-drawings", "3d-visualization", "residential-interior-design"],
    projects: ["hebbal-penthouse", "varthur-sanctuary-apartment"],
  },
  {
    slug: "2d-technical-drawings",
    code: "06",
    title: "2D Technical Drawings",
    short: "Accurate, dimensioned drawings your contractors and carpenters can build from.",
    tag: "CAD • Working drawings",
    icon: PencilRuler,
    image: images.blueprint,
    headline: "Clear drawings for confident construction",
    overview:
      "We prepare the drawing sets needed to build accurately — dimensioned plans, elevations and details — coordinated across civil, electrical, plumbing and carpentry work.",
    needs: [
      "Contractors who need clear instructions",
      "Society or landlord approvals",
      "Accurate carpentry and joinery fabrication",
      "Avoiding rework caused by guesswork",
    ],
    deliverables: [
      {
        title: "Floor & furniture plans",
        text: "Dimensioned layouts with wall changes and furniture positions.",
      },
      {
        title: "Electrical & lighting layouts",
        text: "Switch, socket, light and data points marked to scale.",
      },
      {
        title: "Ceiling & plumbing drawings",
        text: "False ceiling levels, plumbing points and drainage routes.",
      },
      {
        title: "Joinery details",
        text: "Elevations and sections for wardrobes, kitchens and custom units.",
      },
    ],
    benefits: [
      "Fewer site errors and rework",
      "Easier, comparable contractor quotes",
      "Coordination across trades",
      "A permanent record of your space",
    ],
    process: standardProcess,
    faqs: [
      {
        q: "In what format do we receive drawings?",
        a: "Drawings are shared as print-ready PDFs; CAD files can be provided on request.",
      },
    ],
    related: ["space-planning", "3d-visualization", "project-management"],
    projects: ["hebbal-penthouse"],
  },
  {
    slug: "3d-visualization",
    code: "07",
    title: "3D Visualization",
    short: "Realistic previews of materials, finishes and lighting before any work begins on site.",
    tag: "Renders • Walkthroughs",
    icon: Box,
    image: images.render3d,
    headline: "See your space before it is built",
    overview:
      "Realistic 3D views help you understand materials, finishes and lighting together, so decisions are made with confidence and changes happen before anything is ordered.",
    needs: [
      "Difficulty imagining how finishes will look together",
      "Aligning family members on one design",
      "Comparing material options",
      "Presenting a concept to partners or investors",
    ],
    deliverables: [
      {
        title: "Room renders",
        text: "Realistic views of key rooms from natural viewpoints.",
      },
      {
        title: "Material & finish previews",
        text: "Laminates, stone, fabric and paint shown in context.",
      },
      {
        title: "Lighting studies",
        text: "Day and evening moods with planned light fittings.",
      },
      {
        title: "Revision rounds",
        text: "Agreed rounds of changes before the design is finalised.",
      },
    ],
    benefits: [
      "Confident decisions before spending",
      "Fewer changes during execution",
      "Everyone agrees on the same picture",
      "Clear reference for site teams",
    ],
    process: standardProcess,
    faqs: [
      {
        q: "How many revisions are included?",
        a: "Revision rounds are agreed in your proposal so expectations are clear from the start.",
      },
    ],
    related: ["residential-interior-design", "space-planning", "2d-technical-drawings"],
    projects: ["hebbal-penthouse", "contemporary-villa-bengaluru"],
  },
  {
    slug: "project-management",
    code: "08",
    title: "End-to-End Project Management",
    short:
      "One accountable team coordinating scope, milestones, vendors and quality from start to handover.",
    tag: "Turnkey • Coordination",
    icon: ClipboardCheck,
    image: images.joineryWorkshop,
    headline: "One team, one plan, from first measurement to final handover",
    overview:
      "We coordinate scope, schedules, vendors and site teams, communicate progress regularly and run quality checkpoints at each stage so you don't have to manage the project yourself.",
    needs: [
      "No time to supervise contractors",
      "Multiple vendors who don't coordinate",
      "Worries about delays and quality",
      "Wanting a single point of contact",
    ],
    deliverables: [
      {
        title: "Scope coordination",
        text: "Every item, vendor and responsibility listed and agreed.",
      },
      {
        title: "Milestone schedule",
        text: "A realistic timeline with key decision and delivery dates.",
      },
      {
        title: "Progress communication",
        text: "Regular updates with site photos via your preferred channel.",
      },
      {
        title: "Quality checkpoints",
        text: "Inspections at key stages and a snag list before handover.",
      },
    ],
    benefits: [
      "A single point of accountability",
      "Visibility into progress",
      "Problems caught early",
      "A smoother, calmer project",
    ],
    process: standardProcess,
    faqs: [
      {
        q: "Do you manage projects you didn't design?",
        a: "Yes, after reviewing the existing drawings and scope to make sure they are complete.",
      },
    ],
    related: ["residential-interior-design", "home-renovation", "commercial-interior-design"],
    projects: ["varthur-sanctuary-apartment", "aura-lifestyle-flagship-store", "hebbal-penthouse"],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
