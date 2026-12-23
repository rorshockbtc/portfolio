/**
 * Role lenses: same portfolio, framed for the hiring manager reading it.
 * Pure TypeScript (no `@/` imports) so scripts/postbuild-seo.mjs can import it via tsx.
 *
 * Share a lens URL in an application, e.g. hire.colonhyphenbracket.pink/design-engineer.
 * Every claim here must trace back to the résumé or case-studies.ts (AGENTS.md §2.4).
 */

export type LensSlug = "default" | "design-engineer" | "solutions" | "product" | "bizops";

/** Index into PLUG_IN (which column to highlight). */
export type PlugInFocus = 0 | 1 | 2 | 3;

export interface RoleLens {
  slug: LensSlug;
  path: string;
  /** Small line above the headline. */
  eyebrow: string;
  /** One or two plain sentences under the headline. */
  subhead: string;
  /** Case-study slugs for the 8-card Selected Work grid, in order. */
  featured: string[];
  /** Public résumé PDF for this lens. */
  resume: string;
  resumeDownloadName: string;
  /** Closing "open to" sentence. */
  openTo: string;
  /** Default subject for "Get in touch". */
  contactSubject: string;
  plugInFocus?: PlugInFocus;
  seoTitle: string;
  seoDescription: string;
}

const CORE_FEATURED = [
  "custodia",
  "unitedhealth",
  "walmart",
  "colors-type-grids",
  "pipes",
  "marigold",
  "asterisk",
  "semi",
];

const CLIENT_LINE =
  "I also take on client projects: website rebuilds, migrations off bad setups, and small web apps built from scratch.";

export const ROLE_LENSES: Record<LensSlug, RoleLens> = {
  default: {
    slug: "default",
    path: "/",
    eyebrow: "Product Designer · Design Engineer · Systems Architect",
    subhead:
      "15 years on teams that build products: research, interface design, front-end code, and system architecture—for banks, healthcare, retail, and AI. I take work from the first conversation to production React myself.",
    featured: CORE_FEATURED,
    resume: "/resumes/kyle-cyree-resume.pdf",
    resumeDownloadName: "Resume - Kyle Cyree.pdf",
    openTo: `Open to Senior, Lead, Staff, and Principal roles across product design, design engineering, design systems, and product—full-time, contract, or contract-to-hire. ${CLIENT_LINE}`,
    contactSubject: "Full-time role",
    seoTitle: "Kyle Cyree | Product Designer, Design Engineer & Systems Architect",
    seoDescription:
      "Kyle Cyree designs and builds products end to end: research, interface design, production React/TypeScript, and system architecture. 15+ years across Custodia Bank, UnitedHealth Group (35M+ patients), and Walmart (3M+ associates). Remote, Raleigh, NC.",
  },

  "design-engineer": {
    slug: "design-engineer",
    path: "/design-engineer",
    eyebrow: "Design Engineer · UI & Design Systems",
    subhead:
      "I design interfaces and ship them as production code: React, TypeScript, Tailwind, Three.js shaders, and design-token pipelines—backed by 15 years of product design in banking, healthcare, and enterprise.",
    featured: [
      "colors-type-grids",
      "asterisk",
      "marigold",
      "semi",
      "pipes",
      "custodia",
      "unitedhealth",
      "walmart",
    ],
    resume: "/resumes/kyle-cyree-resume-design-engineer.pdf",
    resumeDownloadName: "Resume - Kyle Cyree - Design Engineer.pdf",
    openTo: `Open to Design Engineer, UX Engineer, Design Technologist, and Design Systems roles—full-time, contract, or contract-to-hire. ${CLIENT_LINE}`,
    contactSubject: "Full-time role",
    plugInFocus: 1,
    seoTitle: "Kyle Cyree | Design Engineer — UI & Design Systems",
    seoDescription:
      "Design Engineer shipping production React, TypeScript, Tailwind, Three.js/WebGL, and W3C design-token pipelines, with 15+ years of product design at Custodia Bank, UnitedHealth Group, and Walmart.",
  },

  solutions: {
    slug: "solutions",
    path: "/solutions",
    eyebrow: "Solutions Architect · Forward-Deployed Builder",
    subhead:
      "I sit with executives, compliance, and engineering to map a hard domain—then build the working prototype in days. Fedwire and custody, HIPAA patient apps, enterprise search, and AI agents.",
    featured: [
      "custodia",
      "unitedhealth",
      "walmart",
      "pipes",
      "marigold",
      "colors-type-grids",
      "asterisk",
      "semi",
    ],
    resume: "/resumes/kyle-cyree-resume-solutions.pdf",
    resumeDownloadName: "Resume - Kyle Cyree - Solutions.pdf",
    openTo: `Open to Forward Deployed Engineer, Solutions Architect, Applied AI, and Principal Prototyper roles—full-time, contract, or contract-to-hire. ${CLIENT_LINE}`,
    contactSubject: "Full-time role",
    plugInFocus: 2,
    seoTitle: "Kyle Cyree | Solutions Architect & Forward-Deployed Builder",
    seoDescription:
      "Client-facing architect who maps regulated domains with executives and ships working prototypes in days: a Federal Reserve core-banking prototype in 30 days, HIPAA patient apps for 35M+, enterprise search for 3M+, and MCP/AI agent tooling.",
  },

  product: {
    slug: "product",
    path: "/product",
    eyebrow: "Technical Product Manager · Regulated Products",
    subhead:
      "I turn regulated, ambiguous problems into shipped products—aligning executives, compliance, and engineering, then proving it with working software. UNC MBA; 15 years across fintech, healthcare, and enterprise search.",
    featured: [
      "custodia",
      "unitedhealth",
      "walmart",
      "pipes",
      "marigold",
      "colors-type-grids",
      "semi",
      "asterisk",
    ],
    resume: "/resumes/kyle-cyree-resume-product.pdf",
    resumeDownloadName: "Resume - Kyle Cyree - Product.pdf",
    openTo: `Open to Technical Product Manager and Principal PM roles in fintech, payments, digital health, search, and internal platforms—full-time, contract, or contract-to-hire. ${CLIENT_LINE}`,
    contactSubject: "Full-time role",
    plugInFocus: 2,
    seoTitle: "Kyle Cyree | Technical Product Manager — FinTech, Health & Search",
    seoDescription:
      "Technical product leader with a UNC Kenan-Flagler MBA: Custodia Bank core banking in 30 days, an estimated $100M+ impact from Apple HealthKit adoption at UnitedHealth Group, and enterprise search for 3M+ Walmart associates.",
  },

  bizops: {
    slug: "bizops",
    path: "/bizops",
    eyebrow: "Business Operations · Technical Strategy",
    subhead:
      "An operator with an MBA and a builder's toolkit: scaled marketplace operations at Foodler through its Grubhub acquisition, cut chargebacks 83%, and stood up a regulated bank's product practice from zero.",
    featured: [
      "foodler",
      "custodia",
      "unitedhealth",
      "walmart",
      "chicuinaco",
      "pipes",
      "marigold",
      "colors-type-grids",
    ],
    resume: "/resumes/kyle-cyree-resume-bizops.pdf",
    resumeDownloadName: "Resume - Kyle Cyree - BizOps.pdf",
    openTo: `Open to Business Operations, Strategy & Operations, and Technical Chief of Staff roles—full-time, contract, or contract-to-hire. ${CLIENT_LINE}`,
    contactSubject: "Full-time role",
    plugInFocus: 2,
    seoTitle: "Kyle Cyree | Business Operations & Technical Strategy",
    seoDescription:
      "Operator and builder with a UNC Kenan-Flagler MBA: led Foodler business operations across $500M+ in order volume through its Grubhub acquisition, cut chargebacks 83% ($6M to under $1M), and launched Custodia Bank's product practice.",
  },
};

export const LENS_LIST: RoleLens[] = Object.values(ROLE_LENSES);
export const NON_DEFAULT_LENSES: RoleLens[] = LENS_LIST.filter((l) => l.slug !== "default");

export function lensForPath(pathname: string): RoleLens | undefined {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return LENS_LIST.find((l) => l.path === clean);
}

/** "Where I plug in" — the converged product-team strip shown on every lens. */
export const PLUG_IN = [
  {
    label: "Product design",
    body: "Research, flows, interfaces, and the design systems that hold them together.",
    titles: "Product Designer · UX Lead · Design Systems",
  },
  {
    label: "Design engineering",
    body: "Production React, TypeScript, Tailwind, motion, and token pipelines—no handoff gap.",
    titles: "Design Engineer · UX Engineer · Front-End",
  },
  {
    label: "Product & architecture",
    body: "Regulated domains, data models, executive alignment, and prototypes that prove the plan.",
    titles: "Technical PM · Solutions Architect · BizOps",
  },
  {
    label: "Applied AI",
    body: "Agent-ready design systems, MCP tooling, local models, and private-by-default data.",
    titles: "AI Product · Prototyping · DX",
  },
] as const;
