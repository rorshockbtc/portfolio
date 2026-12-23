/**
 * Short, scannable framing for every case study.
 * Used by the homepage cards and the case study hero so the copy stays in one place.
 * Long-form narrative still lives in ./case-studies.ts.
 */
export interface CaseStudyMeta {
  name: string;
  headline: string;
  myRole: string;
  domain: string;
}

export const CASE_STUDY_META: Record<string, CaseStudyMeta> = {
  custodia: {
    name: "Custodia Bank",
    headline: "A Federal Reserve–grade bank, designed from zero.",
    myRole: "Lead Product Designer · first design hire",
    domain: "Regulated banking & bitcoin custody",
  },
  unitedhealth: {
    name: "UnitedHealth Group",
    headline: "Native patient apps for 35 million patients.",
    myRole: "Senior Product Experience Designer (Fusion)",
    domain: "Healthcare at scale & cybersecurity",
  },
  walmart: {
    name: "Walmart",
    headline: "Search and content tools for 3 million associates.",
    myRole: "Senior UX/UI Design Consultant · Design Lead (via PredictiveUX)",
    domain: "Enterprise retail & LMS",
  },
  pipes: {
    name: "Pipes",
    headline: "A knowledge marketplace where people get paid when AI reads their work.",
    myRole: "Founder, architect & lead designer",
    domain: "AI protocol",
  },
  "colors-type-grids": {
    name: "Accént",
    headline: "An open-source design system built for humans and 7B local AI models.",
    myRole: "Creator & principal architect",
    domain: "Design systems · MIT licensed · rules.json",
  },
  "chb-corporate": {
    name: "Colon Hyphen Bracket",
    headline: "From consumer clipart & persona switching to an enterprise-ready principal architecture studio.",
    myRole: "Founder, principal architect & designer",
    domain: "Enterprise brand · 18→6 routes · 7 live products",
  },
  marigold: {
    name: "Marigold",
    headline: "Exploring two million public records in the browser—too big for spreadsheets, zero data sent to the cloud.",
    myRole: "Architect & lead designer",
    domain: "Public data · Zero-knowledge DuckDB-WASM",
  },
  chicuinaco: {
    name: "Chicuinaco",
    headline: "A four-language site for a mountain estate on a 3G budget.",
    myRole: "Design, brand & engineering",
    domain: "Hospitality · performance",
  },
  asterisk: {
    name: "asterisk *",
    headline: "Write one post and adapt it for six social rooms, with WebGL watercolor shaders and zero OAuth lock-in.",
    myRole: "Creator, product designer & systems architect",
    domain: "WebGL motion · Social tooling · Apache-2.0",
  },
  cassandra: {
    name: "Cassandra",
    headline: "An AI career agent that shows you one decision at a time.",
    myRole: "Architect, designer & builder",
    domain: "Applied AI",
  },
  superstar: {
    name: "Superstar",
    headline: "A private mobile AI companion with memory that carries over.",
    myRole: "Architect, designer & builder",
    domain: "Applied AI · mobile",
  },
  clubhouse1099: {
    name: "Clubhouse 1099",
    headline: "A voice-first network for venture scouts.",
    myRole: "Product design & architecture",
    domain: "Venture · voice AI",
  },
  highdraw: {
    name: "High Draw Golf",
    headline: "Editorial commerce for a golf apparel brand.",
    myRole: "Brand, design & build",
    domain: "Commerce",
  },
  ultralinq: {
    name: "UltraLinq",
    headline: "Faster sign-off for cloud medical imaging.",
    myRole: "Lead Product Designer & Design Director",
    domain: "Clinical software & DICOM",
  },
  foodler: {
    name: "Foodler → Grubhub",
    headline: "A fraud workflow that cut chargebacks 83% for a marketplace Grubhub acquired.",
    myRole: "Director of Business Operations",
    domain: "Consumer marketplace & fraud defense",
  },
  semi: {
    name: "Semi (; - ])",
    headline: "Character consistency, uncapped opt-in memory, and indie-folk songs about open-source software.",
    myRole: "Creator, designer & architect",
    domain: "AI character · Accént 3.0 · music",
  },
};
