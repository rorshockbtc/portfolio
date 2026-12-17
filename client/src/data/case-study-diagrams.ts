/**
 * Pure TypeScript architecture, data-model, and UX journey blueprints for case studies.
 * Imported via relative path from ./case-studies so tsx scripts/postbuild-seo.mjs works cleanly.
 */

export interface ArchitectureNode {
  id: string;
  step: string;
  layer: string;
  title: string;
  summary: string;
  boundaryBadge?: string;
  detail: string;
  constraintSolved: string;
  schemaTitle: string;
  schema: string;
}

export interface ArchitectureView {
  kind: "architecture";
  tabLabel: string;
  boundaryNote?: string;
  nodes: ArchitectureNode[];
}

export interface JourneyPhase {
  id: string;
  phase: string;
  stage: string;
  actorGoal: string;
  friction: string;
  uxCraft: string;
  systemState: string;
  outcomeNote: string;
}

export interface JourneyView {
  kind: "journey";
  tabLabel: string;
  actorLabel: string;
  phases: JourneyPhase[];
}

export type BlueprintView = ArchitectureView | JourneyView;

export interface CaseStudyBlueprint {
  eyebrow?: string;
  title: string;
  subtitle: string;
  views: BlueprintView[];
}

export const CASE_STUDY_BLUEPRINTS: Record<string, CaseStudyBlueprint> = {
  custodia: {
    title: "Frontier Tri-Rail Liquidity & Approval Blueprint",
    subtitle:
      "How three incompatible settlement rails—Fedwire/ACH fiat, institutional Money Market funds, and Bitcoin multi-sig UTXOs—share one auditable state machine.",
    views: [
      {
        kind: "architecture",
        tabLabel: "3-Rail State Machine",
        boundaryNote:
          "Federal Reserve SPDI Examination Boundary: every state transition emits an immutable audit vector before settlement.",
        nodes: [
          {
            id: "custodia-order",
            step: "01",
            layer: "Treasury Desk",
            title: "Order & Rail Selection",
            summary: "Unified entry across Fedwire, Money Market, and BTC custody.",
            detail:
              "Corporate treasurers initiate fiat wires, T+1/T+2 money market allocations, or on-chain Bitcoin transfers from a single ledger without switching apps.",
            constraintSolved:
              "Eliminated context-switching across three disconnected banking portals that previously invited fat-finger routing errors.",
            schemaTitle: "TypeScript Contract · TreasuryOrder",
            schema: `type SettlementRail = "FEDWIRE_ACH" | "MONEY_MARKET" | "BTC_UTXO";

interface TreasuryOrder {
  orderId: string;
  rail: SettlementRail;
  amountAtomic: string;
  settlementWindow: "INSTANT" | "T_PLUS_1" | "T_PLUS_2";
  initiatorId: string;
}`,
          },
          {
            id: "custodia-reserve",
            step: "02",
            layer: "Liquidity Engine",
            title: "Reserve & Window Check",
            summary: "Reconciles full-reserve fiat balances and confirmation depth.",
            detail:
              "Validates 100% full-reserve fiat availability alongside pending on-chain confirmations and Fedwire cutoff windows before locking funds.",
            constraintSolved:
              "Prevented overdraft ambiguity when commercial paper settlement windows overlapped with real-time wire requests.",
            schemaTitle: "TypeScript Contract · ReserveCheck",
            schema: `interface ReserveSnapshot {
  fiatAvailableCents: number;
  moneyMarketAccruedCents: number;
  btcConfirmedSats: number;
  fedwireCutoffOpen: boolean;
  canLock: boolean;
}`,
          },
          {
            id: "custodia-utxo",
            step: "03",
            layer: "Transaction Builder",
            title: "UTXO & Multi-Sig Constructor",
            summary: "Fine-grained mempool fee, change output, and timelock controls.",
            boundaryBadge: "M-of-N Quorum Lock",
            detail:
              "Exposes deterministic UTXO consolidation, priority fee estimation, change addresses, and timelock rules with cryptographic confirmation guards.",
            constraintSolved:
              "Gave institutional custody officers total visibility into coin selection and fees without raw CLI tooling.",
            schemaTitle: "TypeScript Contract · UtxoProposal",
            schema: `interface UtxoProposal {
  inputs: { txid: string; vout: number; sats: number }[];
  feeRateSatVb: number;
  changeAddress: string;
  timelockHeight?: number;
  quorumRequired: { signed: number; threshold: number };
}`,
          },
          {
            id: "custodia-compliance",
            step: "04",
            layer: "BSA/AML Gate",
            title: "Compliance & Policy Hold",
            summary: "Automated limit checks, sanctions screening, and dual sign-off.",
            boundaryBadge: "Examiner Audit Gate",
            detail:
              "Routes high-value wires and custody withdrawals through role-based policy checks, compliance holds, and explicit dual-custody sign-offs.",
            constraintSolved:
              "Surfaced hold reasons and required signers inline instead of silently stalling transfers in back-office queues.",
            schemaTitle: "State Machine · ApprovalState",
            schema: `type ApprovalState =
  | { status: "DRAFT" }
  | { status: "PENDING_QUORUM"; remainingSigners: string[] }
  | { status: "COMPLIANCE_HOLD"; ruleCode: string }
  | { status: "CLEARED"; auditHash: string }
  | { status: "REJECTED"; reason: string };`,
          },
          {
            id: "custodia-settle",
            step: "05",
            layer: "Settlement Ledger",
            title: "Tri-Rail Settlement & Audit",
            summary: "Dispatches to Fedwire, Money Market, or Bitcoin network.",
            detail:
              "Executes final settlement and writes exportable, examiner-ready audit records reconciling on-chain confirmations with off-chain fiat ledgers.",
            constraintSolved:
              "Delivered bank-examiner auditability out of the box in a 30-day core banking sprint.",
            schemaTitle: "Audit Ledger · SettlementReceipt",
            schema: `interface SettlementReceipt {
  orderId: string;
  rail: SettlementRail;
  externalRef: string; // Fedwire IMAD or BTC txid
  settledAtIso: string;
  examinerBundleUrl: string;
}`,
          },
        ],
      },
      {
        kind: "journey",
        tabLabel: "CFO & Examiner Journey",
        actorLabel: "Institutional CFO, Custody Officer & Bank Examiner",
        phases: [
          {
            id: "custodia-j1",
            phase: "Phase 01",
            stage: "Liquidity Allocation Intent",
            actorGoal: "CFO needs to rebalance treasury between fiat reserves, yield, and Bitcoin custody.",
            friction: "Legacy banking portals split fiat wires, money market funds, and custody into separate silos.",
            uxCraft: "Single multi-engine balance allocation view on an 8pt Vignelli grid with zero visual glare.",
            systemState: "Aggregates full-reserve ledger + confirmed UTXO balances into one unified balance snapshot.",
            outcomeNote: "Replaced three fragmented mental models with one calm institutional treasury cockpit.",
          },
          {
            id: "custodia-j2",
            phase: "Phase 02",
            stage: "Guardrailed Construction",
            actorGoal: "Custody officer builds a wire or UTXO consolidation without irreversible fee or routing mistakes.",
            friction: "Ambiguous fee estimators and hidden change outputs create high anxiety on large transfers.",
            uxCraft: "Inline mempool fee allocation, explicit timelock badges, and structured cryptographic confirmation guards.",
            systemState: "Validates inputs, fee bounds, and Fedwire cutoff windows before moving to PENDING_QUORUM.",
            outcomeNote: "Prevented catastrophic key-delegation or wire routing errors before funds ever move.",
          },
          {
            id: "custodia-j3",
            phase: "Phase 03",
            stage: "Quorum & Compliance Sign-Off",
            actorGoal: "Secondary signers and BSA/AML officers verify intent and clear policy holds quickly.",
            friction: "Opaque compliance holds force treasurers to email support to find out why money is stuck.",
            uxCraft: "Clear multi-sig quorum progress indicators and explicit compliance status badges per transaction.",
            systemState: "Cryptographic signature verification + BSA/AML rule evaluation transitions order to CLEARED.",
            outcomeNote: "Accelerated multi-squad engineering and operational sign-off across 100+ sprints.",
          },
          {
            id: "custodia-j4",
            phase: "Phase 04",
            stage: "Examiner Audit Export",
            actorGoal: "Compliance lead produces verifiable transaction history for Federal Reserve examiners.",
            friction: "Manual spreadsheet reconciliation between on-chain hashes and fiat ledgers takes days.",
            uxCraft: "High-density filterable audit ledger with one-click exportable examiner bundles.",
            systemState: "Joins Fedwire IMAD references, MM yield accruals, and Bitcoin txids into immutable receipts.",
            outcomeNote: "Shipped core banking platform in 30 days—operated 2+ years without subsequent design hires.",
          },
        ],
      },
    ],
  },

  unitedhealth: {
    title: "35M-Patient Mobile & Multi-Tenant Token Blueprint",
    subtitle:
      "NDA-safe UX service blueprint and cross-platform token architecture behind the unified UnitedHealth Group / Optum native iOS & Android flagship apps.",
    views: [
      {
        kind: "journey",
        tabLabel: "Patient & HealthKit Journey",
        actorLabel: "Patient & Member (35M+ patients · 400K+ employees)",
        phases: [
          {
            id: "uhg-j1",
            phase: "Phase 01",
            stage: "Biometric Entry & Calm Triage",
            actorGoal: "A stressed patient wants to check coverage or find care immediately without password resets.",
            friction: "Disbanded external agency left fragmented auth screens and high call-center drop-off.",
            uxCraft: "Streamlined biometric sign-in with compassionate microcopy and WCAG AA touch/contrast discipline.",
            systemState: "HIPAA-compliant biometric token exchange restoring session across unified UHG/Optum identity.",
            outcomeNote: "Reduced entry friction during a 75M-user platform stabilization transition.",
          },
          {
            id: "uhg-j2",
            phase: "Phase 02",
            stage: "Two-Tap Coverage & Digital ID",
            actorGoal: "Pull up an insurance card, deductible progress, and co-pay at the clinic front desk.",
            friction: "Insurance deductibles, co-pays, and state plan rules were buried 5+ taps deep in jargon.",
            uxCraft: "Restructured information architecture to surface Digital ID wallet and coverage summary in under two taps.",
            systemState: "Normalized plan-benefit payloads mapped into native SwiftUI (iOS) and Jetpack Compose (Android) cards.",
            outcomeNote: "Personally produced 80%+ of Android and 50%+ of iOS flagship workflows.",
          },
          {
            id: "uhg-j3",
            phase: "Phase 03",
            stage: "HIPAA Consent & Apple HealthKit Sync",
            actorGoal: "Connect health records cleanly without re-entering medications or navigating custom webviews.",
            friction: "Internal teams debated building costly custom health-record sync instead of native platform rails.",
            uxCraft: "Interactive native prototypes demonstrating frictionless HealthKit consent and clear privacy controls.",
            systemState: "Native Apple Health / HealthKit guidelines integration under strict HIPAA permission scoping.",
            outcomeNote: "Executive alignment on native Apple Health adoption drove an estimated $100M+ impact.",
          },
          {
            id: "uhg-j4",
            phase: "Phase 04",
            stage: "Rx Lookup & Self-Service Care",
            actorGoal: "Check real-time prescription pricing and locate in-network care without calling support.",
            friction: "Unpredictable Rx costs and confusing network tiers pushed millions into phone queues.",
            uxCraft: "Plain-language Rx cost comparison and guided care-option cards built for low cognitive load.",
            systemState: "Real-time formulary & provider-network lookup bound to member plan tier and geography.",
            outcomeNote: "Kept patients out of call-center queues while unifying UX across newly acquired hospital groups.",
          },
        ],
      },
      {
        kind: "architecture",
        tabLabel: "Multi-Tenant Token Federation",
        boundaryNote:
          "HIPAA & Acquisition Governance: one shared core system skins regional Optum clinics and acquired hospital networks.",
        nodes: [
          {
            id: "uhg-core",
            step: "01",
            layer: "Design Governance",
            title: "Core Clinical Token Contract",
            summary: "Shared typography, spacing, and WCAG AA contrast foundations.",
            detail:
              "Standardized semantic tokens across UnitedHealth Group and Optum so accessibility and clinical readability never regress across brands.",
            constraintSolved:
              "Ended visual drift and duplicated component maintenance across dozens of internal product pillars.",
            schemaTitle: "Token Schema · ClinicalTheme",
            schema: `interface ClinicalThemeTokens {
  brandId: "uhg" | "optum" | "regional-clinic";
  surfacePrimary: string;
  inkPrimary: string;       // >= 7:1 contrast
  actionPrimary: string;    // >= 4.5:1 AA
  minTouchTargetDp: 44;
}`,
          },
          {
            id: "uhg-tenant",
            step: "02",
            layer: "Multi-Brand Layer",
            title: "Hospital Acquisition Skinning",
            summary: "Applies regional hospital branding without forking app code.",
            detail:
              "Newly acquired regional hospital networks inherit proven patient flows while swapping brand palette, logos, and plan-specific copy.",
            constraintSolved:
              "Allowed M&A hospital integrations to launch modern mobile experiences in weeks instead of rebuilding.",
            schemaTitle: "Config Contract · TenantAdapter",
            schema: `interface TenantAdapter {
  tenantSlug: string;
  paletteOverride: Partial<ClinicalThemeTokens>;
  features: {
    appleHealthKit: boolean;
    rxPriceLookup: boolean;
    digitalIdWallet: boolean;
  };
}`,
          },
          {
            id: "uhg-native",
            step: "03",
            layer: "Native Clients",
            title: "SwiftUI & Jetpack Compose Parity",
            summary: "Native OS ergonomics across 80% Android and 50% iOS screens.",
            detail:
              "Translated shared UX patterns into authentic Apple HIG and Android Material Design conventions rather than lowest-common-denominator wrappers.",
            constraintSolved:
              "Preserved native accessibility (VoiceOver / TalkBack) and HealthKit fidelity at 35M-patient scale.",
            schemaTitle: "Platform Mapping · NativeSurface",
            schema: `type NativeSurfaceMap = {
  ios: "SwiftUI + Apple HIG + HealthKit";
  android: "Jetpack Compose + Material";
  sharedContract: "Semantic tokens + WCAG AA audit";
};`,
          },
          {
            id: "uhg-fusion",
            step: "04",
            layer: "Fusion Alignment",
            title: "C-Suite & Security Triage Alignment",
            summary: "Cross-pillar governance linking UX, clinical, and cyber triage.",
            boundaryBadge: "HIPAA & Cyber Triage",
            detail:
              "Embedded inside Fusion to align executives, clinical compliance, and enterprise cybersecurity teams on unified triage protocols.",
            constraintSolved:
              "Bridged product design with executive business strategy and high-stakes security incident workflows.",
            schemaTitle: "Governance · CrossPillarSignoff",
            schema: `interface CrossPillarGate {
  clinicalComplianceApproved: boolean;
  wcagAaVerified: boolean;
  cyberTriageProtocolLinked: boolean;
  targetRolloutPopulation: "35M+ patients";
}`,
          },
        ],
      },
    ],
  },

  walmart: {
    title: "3M-Associate Graph Search & LMS Architecture",
    subtitle:
      "Migrating Walmart's global Content Distribution Platform from brittle keyword portals to GraphQL-powered semantic search and version-safe authoring.",
    views: [
      {
        kind: "architecture",
        tabLabel: "GraphQL Search Pipeline",
        boundaryNote:
          "Global Workforce Scale: role-scoped curriculum discovery for 3,000,000+ store, DC, and corporate associates.",
        nodes: [
          {
            id: "wm-query",
            step: "01",
            layer: "Floor & Mobile UI",
            title: "Associate Search Intent",
            summary: "Captures natural floor queries with role and location context.",
            detail:
              "Associates search for safety procedures, device tasks, or career certifications from shared retail floor terminals or mobile devices.",
            constraintSolved:
              "Replaced dead-end legacy portal menus where associates had to know internal course codes to find help.",
            schemaTitle: "GraphQL Input · SearchContext",
            schema: `input AssociateSearchInput {
  query: String!
  roleCode: String!
  facilityType: FacilityType! # STORE | DC | CORPORATE
  locale: String!
}`,
          },
          {
            id: "wm-ontology",
            step: "02",
            layer: "Enterprise Knowledge",
            title: "Semantic Taxonomy & Graph",
            summary: "Maps career paths, prerequisites, and localized procedures.",
            detail:
              "Models relationships between job roles, mandatory compliance certifications, equipment guides, and regional store SOPs inside a graph database.",
            constraintSolved:
              "Surfaced prerequisite modules and adjacent skills automatically instead of returning flat keyword lists.",
            schemaTitle: "Graph Model · CurriculumEdge",
            schema: `type LearningNode {
  id: ID!
  title: String!
  modality: Modality!
  prerequisites: [LearningNode!]!
  appliesToRoles: [RoleNode!]!
}`,
          },
          {
            id: "wm-graphql",
            step: "03",
            layer: "API Layer",
            title: "Federated GraphQL Resolver",
            summary: "Unifies fragmented legacy LMS tables into one typed schema.",
            detail:
              "Replaced brittle multi-join relational queries with a unified GraphQL layer serving search, facets, and real-time completion status.",
            constraintSolved:
              "Eliminated multi-second page loads and inconsistent metadata across global training catalogs.",
            schemaTitle: "GraphQL Query · SearchCurriculum",
            schema: `query SearchCurriculum($input: AssociateSearchInput!) {
  searchLearning(input: $input) {
    totalCount
    items { id title estimatedMinutes status }
    facets { category count }
  }
}`,
          },
          {
            id: "wm-author",
            step: "04",
            layer: "CDP Admin Suite",
            title: "Version-Safe Authoring Engine",
            summary: "Manual metadata tagging, instant preview, and delete guards.",
            boundaryBadge: "Regression Safeguard",
            detail:
              "Gives instructional designers structured metadata controls, live previews, and state-driven deletion checks before unpublishing active courses.",
            constraintSolved:
              "Prevented accidental catalog regressions from breaking compliance courses for millions of learners.",
            schemaTitle: "State Guard · PublishSafeguard",
            schema: `interface PublishGuard {
  contentId: string;
  activeEnrolledLearners: number;
  versionStatus: "DRAFT" | "PREVIEW" | "PUBLISHED" | "ARCHIVED";
  requiresMigrationBeforeDelete: boolean;
}`,
          },
          {
            id: "wm-terminal",
            step: "05",
            layer: "Learner Experience",
            title: "Resumable Floor-Terminal LMS",
            summary: "Distraction-free modules with pause/resume across shifts.",
            detail:
              "Tracks progress cleanly across shared store terminals so associates can pause mid-module when called back to the floor and resume without loss.",
            constraintSolved:
              "Eliminated forced course restarts on timed-out shared retail workstations.",
            schemaTitle: "Session State · LearnerCheckpoint",
            schema: `interface LearnerCheckpoint {
  associateHash: string;
  moduleId: string;
  stepIndex: number;
  savedAtIso: string;
  resumableAcrossTerminals: true;
}`,
          },
        ],
      },
      {
        kind: "journey",
        tabLabel: "Author & Associate Journey",
        actorLabel: "Instructional Designer & Retail Floor Associate (3M workforce)",
        phases: [
          {
            id: "wm-j1",
            phase: "Phase 01",
            stage: "Structured Metadata Authoring",
            actorGoal: "Instructional designer publishes an updated safety procedure for specific store departments.",
            friction: "Legacy CDP admin lacked taxonomy validation, leaving courses invisible in search.",
            uxCraft: "Guided manual admin authoring form with structured ontology tags and instant learner preview.",
            systemState: "Writes typed taxonomy edges into the graph database with draft version isolation.",
            outcomeNote: "Made new training discoverable immediately upon publish.",
          },
          {
            id: "wm-j2",
            phase: "Phase 02",
            stage: "Deletion & Version Safeguard",
            actorGoal: "Admin retires an outdated module without stranding associates mid-certification.",
            friction: "Hard-deleting legacy records broke prerequisite chains across millions of learner transcripts.",
            uxCraft: "State-driven warning modal showing active learner count and safe archive/redirect paths.",
            systemState: "Blocks destructive delete when activeEnrolledLearners > 0; enforces versioned deprecation.",
            outcomeNote: "Eliminated accidental catalog regressions across the global LMS.",
          },
          {
            id: "wm-j3",
            phase: "Phase 03",
            stage: "Role-Scoped Graph Discovery",
            actorGoal: "Store associate searches 'Phone Service' on a floor terminal to solve a customer issue.",
            friction: "Keyword search returned hundreds of irrelevant corporate or warehouse PDFs.",
            uxCraft: "High-density scannable results with highlighted snippets, department facets, and modality tags.",
            systemState: "GraphQL resolver ranks nodes connected to the associate's role, store format, and locale.",
            outcomeNote: "Connected 3M associates directly to relevant procedures and career certifications.",
          },
          {
            id: "wm-j4",
            phase: "Phase 04",
            stage: "Interruptible Shift Learning",
            actorGoal: "Complete a required certification across two busy store shifts on shared terminals.",
            friction: "Session timeouts on shared floor kiosks wiped progress and forced restarts.",
            uxCraft: "Distraction-free module shell with explicit save-state confirmation and one-click resume.",
            systemState: "Persists granular step checkpoints globally across time zones in real time.",
            outcomeNote: "Unified modern authoring and reliable learner UX under Walmart's global design system.",
          },
        ],
      },
    ],
  },

  "colors-type-grids": {
    title: "W3C Token & 7B Local AI Governance Pipeline",
    subtitle:
      "How Accént 3.0 serves humans and small 7B–14B local LLMs from one W3C token source, 197 regex-enforced rules, and a 4-phase prompt compiler.",
    views: [
      {
        kind: "architecture",
        tabLabel: "Token & 7B Rule Compiler",
        boundaryNote:
          "Machine-Enforceable Design Governance: every UI invariant ships with deterministic violationPatterns.",
        nodes: [
          {
            id: "acc-tokens",
            step: "01",
            layer: "W3C DTCG Source",
            title: "design-tokens.json",
            summary: "Single source of truth for Warm Sandstone, ink, and 8pt scale.",
            detail:
              "Encodes Josef Albers' Relief & Focus color relativity (Warm Sandstone #E8E2D5, 49 AAA pairings) and Massimo Vignelli's 8pt grid as W3C tokens.",
            constraintSolved:
              "Replaced clinical #FFFFFF glare and uncalibrated arbitrary spacing with a single mathematical token contract.",
            schemaTitle: "W3C DTCG · design-tokens.json",
            schema: `{
  "color": {
    "surface": { "sandstone": { "$value": "#E8E2D5" } },
    "accent":  { "focus":     { "$value": "#FE299E" } },
    "accent":  { "fill":      { "$value": "#B81468" } }
  },
  "type": { "floor": { "$value": "13px" } }
}`,
          },
          {
            id: "acc-presets",
            step: "02",
            layer: "Dialect Engine",
            title: "Multi-Brand Preset Adapter",
            summary: "Forkable profiles for Pipes, CHB Corporate, Portfolio & Semi.",
            detail:
              "Compiles one core contract into distinct brand dialects (editorial-sandstone, playful-principal, cassandra-noir) without breaking Layer 1 invariants.",
            constraintSolved:
              "Let 8+ live products share one accessible foundation while looking intentionally tailored to each audience.",
            schemaTitle: "TypeScript Contract · BrandPreset",
            schema: `interface BrandPreset {
  id: "editorial-sandstone" | "playful-principal" | "cassandra-noir";
  surfaceCanvas: string;
  displayFont: string;
  ctaRadius: "6px" | "9999px";
  inheritsLayer1Invariants: true;
}`,
          },
          {
            id: "acc-rules",
            step: "03",
            layer: "Machine Contract",
            title: "/rules.json (197 Regex Gates)",
            summary: "Edge-cached rule registry catching sub-13px & nested-card slop.",
            boundaryBadge: "197 Automated Rules",
            detail:
              "Exports 197 AgentRule objects across 43 documentation modules with JavaScript RegExp violationPatterns for CI and local IDE linting.",
            constraintSolved:
              "Stopped AI models from inventing h-[37px] heights, nested cards inside cards, or low-contrast grey labels.",
            schemaTitle: "Rule Schema · AgentRule",
            schema: `interface AgentRule {
  id: "type.floor-13px" | "card.no-nesting" | "button.hit-area-44";
  severity: "error" | "warn";
  violationPatterns: string[]; // RegExp strings
  remediation: string;
}`,
          },
          {
            id: "acc-compiler",
            step: "04",
            layer: "Hardware-Aware AI",
            title: "4-Phase 7B Stepwise Compiler",
            summary: "Chunks UI generation into ~200-token phases for 8–16GB laptops.",
            detail:
              "Breaks frontend generation into Skeleton -> Primitives -> Editorial Data -> Walkthrough so Qwen 2.5 Coder 7B stays sharp and passes regex checks per step.",
            constraintSolved:
              "Prevented 7B local models from choking on 2,500-word monolithic prompts and burning 5x tokens.",
            schemaTitle: "Compiler · StepwisePlan",
            schema: `type HardwareTier = "local-7b" | "local-14b-32b" | "cloud-frontier";

const PHASES = [
  "01_skeleton_grid",
  "02_accent_primitives",
  "03_editorial_data",
  "04_regex_walkthrough"
] as const;`,
          },
          {
            id: "acc-targets",
            step: "05",
            layer: "Shipped Targets",
            title: "React, SwiftUI & Compose UI",
            summary: "Validated components across Web, macOS, iOS, and Android.",
            detail:
              "Powers design.pipes.pink (43 live pages), Pipes, Marigold, asterisk, Semi, and BANG! small-business skeletons under MIT.",
            constraintSolved:
              "Closed the gap between Figma documentation and actual production components across platforms.",
            schemaTitle: "Output · VerifiedTargets",
            schema: `type CompiledOutputs = {
  web: "accent-ui (React + Tailwind CSS vars)";
  ios: "SwiftUI Color/Font extensions";
  android: "Jetpack Compose Theme tokens";
  aiGate: "197 regex checks passed";
};`,
          },
        ],
      },
      {
        kind: "journey",
        tabLabel: "Human + Local AI Workflow",
        actorLabel: "Product Designer, Engineer, Small-Business Owner & 7B Local LLM",
        phases: [
          {
            id: "acc-j1",
            phase: "Phase 01",
            stage: "Dual-Audience Discovery",
            actorGoal: "Human reads prose guidelines while a coding agent fetches machine rules.",
            friction: "Traditional design systems write 40-page Figma docs that LLMs ignore or hallucinate past.",
            uxCraft: "43 interactive pages with Overview, Guidelines, Specs, and Accessibility tabs + Ask Semi.",
            systemState: "Serves human HTML alongside static edge-cached /rules.json from the exact same modules.",
            outcomeNote: "Zero drift between what humans read and what agents validate.",
          },
          {
            id: "acc-j2",
            phase: "Phase 02",
            stage: "Skeleton & Relief Selection",
            actorGoal: "Pick a fixed layout skeleton (Storefront, Service, Portfolio, or Thesis) without breaking the grid.",
            friction: "Blank canvases lead non-designers and LLMs to stack boxes inside boxes with noisy colors.",
            uxCraft: "12 architectural rooms enforcing 90%+ Warm Sandstone relief and <10% Sovereign Pink focus.",
            systemState: "Locks CSS custom properties to Layer 1 invariants (8pt spacing, >=13px type, 44px hits).",
            outcomeNote: "Cuts 450nm blue-light scatter by 16.5% while preserving 12.6:1 AAA ink contrast.",
          },
          {
            id: "acc-j3",
            phase: "Phase 03",
            stage: "Stepwise 7B Generation",
            actorGoal: "Generate or edit a page locally on an 8GB–16GB laptop with zero cloud API fees.",
            friction: "Long prompts overwhelm 7B models, producing broken contrast and arbitrary pixel values.",
            uxCraft: "Hardware-aware compiler guides 4 short ~200-token passes with clear visual feedback.",
            systemState: "Runs violationPatterns regex gates after each phase before advancing to the next.",
            outcomeNote: "Enables Main Street owners in BANG! to ship accessible pages locally.",
          },
          {
            id: "acc-j4",
            phase: "Phase 04",
            stage: "Two-Tier Motion & Release",
            actorGoal: "Apply calm utility motion for daily tools and expressive editorial choreography for launches.",
            friction: "Slow bounce animations ruin productivity tools; flat transitions make marketing pages lifeless.",
            uxCraft: "Tier 1 Product Motion (120–320ms, zero text shift) vs. Tier 2 Editorial Showcase choreography.",
            systemState: "Wrapped in MotionConfig reducedMotion='user' and published open-source under MIT.",
            outcomeNote: "Dogfooded across every live Colon Hyphen Bracket product and client build.",
          },
        ],
      },
    ],
  },

  pipes: {
    title: "Content-Addressed Knowledge Graph & HTTP 402 Gate",
    subtitle:
      "How a private draft in Hash + Semi seals into a SHA-256 Merkle namespace across Web, macOS Desktop, iOS, and paid MCP agent citations.",
    views: [
      {
        kind: "architecture",
        tabLabel: "Merkle Graph & HTTP 402 Gate",
        boundaryNote:
          "Sovereign Attribution Boundary: human-curated primary sources are SHA-256 sealed and pay 70% royalties on agent reads.",
        nodes: [
          {
            id: "pipes-hash",
            step: "01",
            layer: "Epistemic Atelier",
            title: "Hash Sanctuary + Semi",
            summary: "Private thinking desk with Socratic sparring and Substack import.",
            detail:
              "Creators draft notes privately in Hash (/write), spar with Semi's persistent Socratic memory, and explore connections in 3D Galaxy view.",
            constraintSolved:
              "Separated private thinking from public publishing so drafts aren't prematurely scraped or flattened by ghostwriting.",
            schemaTitle: "TypeScript Contract · HashDraft",
            schema: `interface HashDraft {
  draftId: string;
  authorId: string;
  markdown: string;
  sourceUrls: string[];
  visibility: "PRIVATE_LOCAL" | "READY_TO_SEAL";
}`,
          },
          {
            id: "pipes-seal",
            step: "02",
            layer: "Ampersand Graph",
            title: "SHA-256 Seal-to-Pipe",
            summary: "Content-addresses monographs with OpenTimestamps provenance.",
            boundaryBadge: "SHA-256 Content Addressed",
            detail:
              "Sealing computes a SHA-256 Merkle-DAG hash inside a deeded namespace (e.g., pipe\\bitcoin) and anchors provenance via OpenTimestamps.",
            constraintSolved:
              "Gave authors verifiable ownership and immutable citations instead of ephemeral blog URLs.",
            schemaTitle: "Protocol Schema · PipeNode",
            schema: `interface PipeNode {
  cid: string;          // SHA-256 Merkle hash
  namespace: string;    // e.g. "pipe\\bitcoin"
  parentCids: string[];
  otsProof?: string;    // OpenTimestamps receipt
  royaltySplitBps: 7000; // 70% to curator
}`,
          },
          {
            id: "pipes-sync",
            step: "03",
            layer: "Multi-Platform Sync",
            title: "Web, Tauri/Rust & iOS Replicas",
            summary: "PostgreSQL/Drizzle synced to SQLite, OPFS & WebGPU caches.",
            detail:
              "Replicates namespaces across Next.js web, native macOS ! BANG IDE (Tauri 2.0/Rust), iOS (SwiftUI), and in-browser DuckDB-WASM classrooms.",
            constraintSolved:
              "Eliminated recurring cloud RAG bills by pushing vector and SQL search onto the user's own device ($0.00 marginal AI cost).",
            schemaTitle: "Sync Topology · ReplicaTargets",
            schema: `type ReplicaStore =
  | { target: "WEB_CLOUD"; engine: "PostgreSQL + Drizzle" }
  | { target: "MAC_DESKTOP"; engine: "Tauri 2.0 + Rust + SQLite" }
  | { target: "IOS_NATIVE"; engine: "SwiftUI + Local Cache" }
  | { target: "CLASSROOM"; engine: "DuckDB-WASM + WebGPU" };`,
          },
          {
            id: "pipes-mcp",
            step: "04",
            layer: "Agent Protocol",
            title: "MCP & HTTP 402 Agent Gate",
            summary: "Metered primary-source context for Claude, Cursor & REST.",
            boundaryBadge: "HTTP 402 Payment Gate",
            detail:
              "Exposes cryptographically verified context graphs over Model Context Protocol (MCP) and REST with HTTP 402 micro-payment challenges.",
            constraintSolved:
              "Stopped AI labs from scraping curated human knowledge for free while giving agents grounded, non-hallucinated sources.",
            schemaTitle: "HTTP 402 · MCP Challenge Header",
            schema: `HTTP/1.1 402 Payment Required
X-Pipes-Namespace: pipe\\bitcoin
X-Pipes-CID: sha256:9f84...c21a
X-Pipes-Rails: lightning-sats, usd-micro
X-Pipes-Creator-Share: 70%`,
          },
          {
            id: "pipes-royalty",
            step: "05",
            layer: "Settlement & Audio",
            title: "70% Split & Podcast Pavilion",
            summary: "Routes USD/Lightning payouts and 2-host neural audio.",
            detail:
              "Settles non-custodial Bitcoin Lightning or USD royalties back to curators and powers 2-host neural audio briefings (Semi & Greater).",
            constraintSolved:
              "Aligned economic incentives between human domain experts, learners across 90+ languages, and AI agents.",
            schemaTitle: "Payout Record · RoyaltyEvent",
            schema: `interface RoyaltyEvent {
  cid: string;
  consumerAgent: "claude-desktop" | "cursor" | "rest";
  curatorSharePct: 70;
  rail: "BTC_LIGHTNING" | "USD";
}`,
          },
        ],
      },
      {
        kind: "journey",
        tabLabel: "Curator-to-Classroom Journey",
        actorLabel: "Domain Curator, Global Learner & Autonomous Coding Agent",
        phases: [
          {
            id: "pipes-j1",
            phase: "Phase 01",
            stage: "Private Socratic Drafting",
            actorGoal: "Researcher clarifies complex primary-source ideas without AI ghostwriting.",
            friction: "Standard AI chatboxes rewrite human voice into generic slop and train on private notes.",
            uxCraft: "Hash Sanctuary (/write) paired with Semi asking targeted Socratic clarifying questions.",
            systemState: "Draft stays private in user-controlled storage until explicitly sealed.",
            outcomeNote: "Preserves authentic human voice and epistemic rigor.",
          },
          {
            id: "pipes-j2",
            phase: "Phase 02",
            stage: "Seal to Deeded Namespace",
            actorGoal: "Publish verified primary sources with permanent cryptographic attribution.",
            friction: "Open web essays get scraped without credit or monetization.",
            uxCraft: "One-click 'Seal to Pipe' workflow with visual SHA-256 verification and provenance badge.",
            systemState: "Hashes monograph into Ampersand Merkle-DAG and anchors OpenTimestamps receipt.",
            outcomeNote: "Turns domain expertise into deeded, verifiable digital property.",
          },
          {
            id: "pipes-j3",
            phase: "Phase 03",
            stage: "15-Second Global Classroom Mount",
            actorGoal: "Launch an interactive curriculum (e.g., My First Bitcoin) in 90+ languages.",
            friction: "Cloud LMS + RAG hosting costs thousands per month and breaks on low budgets.",
            uxCraft: "Turnkey Greater (>) classroom with 100% editable canon and instant language switcher.",
            systemState: "Single CLI command (npx @pipes/greater) mounts local DuckDB-WASM + WebGPU tutor.",
            outcomeNote: "$0.00 marginal cloud AI cost per student across 90+ languages.",
          },
          {
            id: "pipes-j4",
            phase: "Phase 04",
            stage: "Paid MCP Agent Citation",
            actorGoal: "Coding or research agent pulls verified specs instead of hallucinating.",
            friction: "Developers waste hours debugging stale, unverified LLM outputs.",
            uxCraft: "1-click Developer MCP Hub setup for Claude Desktop and Cursor IDE.",
            systemState: "HTTP 402 gate verifies micro-payment and credits 70% directly to the human curator.",
            outcomeNote: "Closes the economic loop between verified human knowledge and AI consumption.",
          },
        ],
      },
    ],
  },

  marigold: {
    title: "Zero-Cloud Public Data & Privacy-Blinding Pipeline",
    subtitle:
      "How Marigold lets citizens, researchers, and local clerks analyze 2M+ public-source records (census, public health, property, farm, and civic registries) in browser RAM with zero PII sent to any server.",
    views: [
      {
        kind: "architecture",
        tabLabel: "Zero-Cloud DuckDB Pipeline",
        boundaryNote:
          "Browser Privacy Wall: multi-GB CSV/Parquet files, SQL queries, and entity resolution run 100% in local RAM (0 bytes of PII leave the device).",
        nodes: [
          {
            id: "mg-ingest",
            step: "01",
            layer: "Public Data Input",
            title: "Multi-GB Public Datasets",
            summary: "Census, public health, property, farm & civic Parquet/CSV.",
            detail:
              "Opens massive public-source files directly from disk—datasets legally open to the public yet far too large for Excel or Google Sheets.",
            constraintSolved:
              "Removed the 1M-row spreadsheet wall that keeps everyday citizens and local researchers locked out of public data.",
            schemaTitle: "Dataset Input · PublicTable",
            schema: `type PublicDomain =
  | "CENSUS" | "PUBLIC_HEALTH"
  | "PROPERTY" | "AGRICULTURE" | "CIVIC_REGISTRY";

interface LocalDatasetHandle {
  fileName: string; // e.g. "public_records.parquet"
  domain: PublicDomain;
  rowCount: number; // 2,000,000+ supported
}`,
          },
          {
            id: "mg-worker",
            step: "02",
            layer: "Client Compute",
            title: "OPFS & Comlink Web Worker",
            summary: "Persists files locally and offloads heavy scans off the UI thread.",
            boundaryBadge: "100% Local Client RAM",
            detail:
              "Stores buffers in the Origin Private File System (OPFS) and streams queries through a Comlink Web Worker so the interface stays at 60fps.",
            constraintSolved:
              "Eliminated browser tab freezes and wiped out cloud database hosting bills entirely.",
            schemaTitle: "Worker Contract · DuckDbWorker",
            schema: `// Runs off main thread via Comlink
export async function executePublicDatasetQuery(
  sql: string,
  buffer: Uint8Array
): Promise<Record<string, unknown>[]> {
  await db.registerFileBuffer("public_records.parquet", buffer);
  return (await conn.query(sql)).toArray().map((r) => r.toJSON());
}`,
          },
          {
            id: "mg-linkage",
            step: "03",
            layer: "Entity Resolution",
            title: "DuckDB-WASM + Fellegi-Sunter",
            summary: "Sub-40ms SQL aggregations & 10.2ms 1,000-pair linkage.",
            detail:
              "Executes multi-column analytical SQL alongside probabilistic Fellegi-Sunter & Levenshtein record linkage to reconcile messy cross-table public records.",
            constraintSolved:
              "Benchmarked at 100% precision and 100% recall on 1,000-pair ground truth in 10.2ms without naive string-match false positives.",
            schemaTitle: "Linkage Engine · MatchWeights",
            schema: `interface FellegiSunterPair {
  recordA: string;
  recordB: string;
  logLikelihoodRatio: number;
  levenshteinScore: number;
  classification: "MATCH" | "REVIEW" | "NON_MATCH";
}`,
          },
          {
            id: "mg-blind",
            step: "04",
            layer: "Web Crypto Shield",
            title: "AES-256-GCM Zero-PII Blinding",
            summary: "Strips personal identifiers into synthetic hashes before AI.",
            boundaryBadge: "0 Bytes PII Network Egress",
            detail:
              "Replaces individual names and street addresses with cryptographic entity tokens locally before any prompt reaches the AI concierge.",
            constraintSolved:
              "Allowed AI-assisted SQL generation and narrative summaries on sensitive public-health or household records with zero PII exposure.",
            schemaTitle: "Zero-PII Protocol · BlindingMap",
            schema: `export interface BlindingMap {
  [blindToken: string]: { realLabel: string; regionCode: string };
}

// LLM only ever sees "ENT_7a4c91f2 in region 28049"
export function blindEntityRecord(r: PublicRecord): {
  blindedContext: string;
  map: BlindingMap;
};`,
          },
          {
            id: "mg-story",
            step: "05",
            layer: "Citizen Intelligence",
            title: "Mari AI Concierge & Data Stories",
            summary: "Natural-language SQL, Mission Kanban & local RAM re-hydration.",
            detail:
              "Translates plain-English questions into local DuckDB SQL, plots regional charts, and re-hydrates real labels locally in browser RAM for collaborative triage.",
            constraintSolved:
              "Empowered non-technical citizens, journalists, and clerks to crowdsource verifiable insights without writing SQL from scratch.",
            schemaTitle: "Output · DataStoryCard",
            schema: `interface DataStoryCard {
  question: string;
  generatedSql: string;
  cohortSize: number;
  rehydratedLocally: true;
  shareableMode: "AGGREGATED_ONLY";
}`,
          },
        ],
      },
      {
        kind: "journey",
        tabLabel: "Citizen Research Journey",
        actorLabel: "Citizen Researcher, Public-Health Analyst, Journalist or Local Clerk",
        phases: [
          {
            id: "mg-j1",
            phase: "Phase 01",
            stage: "Drop a File Too Big for Excel",
            actorGoal: "Open a 2M-row public health, census, farm, or property file without provisioning cloud servers.",
            friction: "Consumer spreadsheets crash past ~1M rows; cloud BI tools require paid accounts and risky uploads.",
            uxCraft: "Calm Albers Sand (#F5EFE6) drop-zone that mounts local Parquet/CSV files in seconds.",
            systemState: "Loads file buffer into OPFS and registers table inside the DuckDB-WASM Web Worker.",
            outcomeNote: "Turns any laptop browser into a sub-40ms analytical SQL workstation.",
          },
          {
            id: "mg-j2",
            phase: "Phase 02",
            stage: "Probabilistic Record Linkage",
            actorGoal: "Cross-reference messy records across two public agencies (e.g., property parcels and agricultural grants).",
            friction: "Typos and inconsistent formatting break naive VLOOKUPs and create false accusations.",
            uxCraft: "Interactive Playbook Builder & Linkage Lab visualizing match weights and confidence thresholds.",
            systemState: "Runs Fellegi-Sunter + Levenshtein linkage in browser memory (10.2ms / 1,000-pair benchmark).",
            outcomeNote: "100% precision and 100% recall on ground-truth verification.",
          },
          {
            id: "mg-j3",
            phase: "Phase 03",
            stage: "Collaborative Cohort Triage",
            actorGoal: "Tag-team anomalies or regional trends with fellow researchers in an organized workflow.",
            friction: "Ad-hoc CSV exports and email threads lose track of what has already been verified.",
            uxCraft: "Mission Kanban board grouping statistical cohorts for structured team review at 60fps.",
            systemState: "Web Worker computes cohort slices while keeping main thread responsive.",
            outcomeNote: "Scales citizen investigation cleanly across 2,000,000+ active records.",
          },
          {
            id: "mg-j4",
            phase: "Phase 04",
            stage: "Zero-PII AI Data Story",
            actorGoal: "Ask plain-English questions and publish a verifiable chart or story without leaking private data.",
            friction: "Pasting raw citizen or health records into commercial LLMs creates severe privacy liability.",
            uxCraft: "'Mari' AI concierge pairs generated SQL with regional distribution charts and transparent provenance.",
            systemState: "Web Crypto AES-256-GCM blinds identifiers pre-prompt and re-hydrates locally in RAM.",
            outcomeNote: "Zero bytes of personal data ever leave the user's machine.",
          },
        ],
      },
    ],
  },

  asterisk: {
    title: "Deterministic 6-Room Engine & Watercolor Shader Pipeline",
    subtitle:
      "How asterisk (*) preserves 100% of an author's voice across six social rooms with zero day-one OAuth lock-in, paired with Three.js GLSL and 2D Canvas pigment physics.",
    views: [
      {
        kind: "architecture",
        tabLabel: "Channel Engine & GLSL Shaders",
        boundaryNote:
          "Zero-Gatekeeping & Local-First: works with 0 API keys via Copy & Open, and runs locally on SQLite with zero cloud env vars.",
        nodes: [
          {
            id: "ast-draft",
            step: "01",
            layer: "Composing Desk",
            title: "Single-Sheet Author Draft",
            summary: "Write once in your own words with up to 4 images + Pipe/Hash sync.",
            detail:
              "Authors compose one canonical thought without scheduling-calendar clutter or AI rewriting, pulling visuals directly from Pipes and syncing drafts back to Hash (#).",
            constraintSolved:
              "Ended the exhaustion of manually rewriting one shipping update six different ways—and banned AI engagement-bait flattening.",
            schemaTitle: "TypeScript Contract · CanonicalPost",
            schema: `interface CanonicalPost {
  id: string;
  body: string;          // 100% author's own words
  linkUrl?: string;
  media: { src: string; width: number; height: number }[];
  hashEntryId?: string;  // Two-way Hash (#) sync
}`,
          },
          {
            id: "ast-rules",
            step: "02",
            layer: "Pure TS Engine",
            title: "Deterministic 6-Room Physics",
            summary: "Self-reply links, sentence-boundary X splits & 4:5 IG checks.",
            detail:
              "Applies inspectable per-room formatting rules: moves URLs into Threads/Facebook self-replies, splits X threads cleanly at sentences, and checks Instagram 4:5 frames.",
            constraintSolved:
              "Avoided algorithmic link throttling and awkward mid-word clipping without ever touching an LLM rewriter.",
            schemaTitle: "Pure Function · adaptForRoom",
            schema: `type RoomId = "threads" | "x" | "facebook" | "substack" | "instagram" | "tiktok" | "nostr";

interface AdaptedRoom {
  room: RoomId;
  primaryChunks: string[];
  selfReplyLink?: string;
  cropWarning4x5: boolean;
}`,
          },
          {
            id: "ast-dispatch",
            step: "03",
            layer: "Publishing Layer",
            title: "Copy & Open / Direct API & NIP-07",
            summary: "Day-one zero-key workflow plus optional direct multi-channel post.",
            boundaryBadge: "0 Keys Needed Day One",
            detail:
              "Ships immediate Copy & Open handoff before any OAuth setup, alongside direct API dispatch for Threads, X, Facebook Pages, and Nostr (NIP-07), backed by Neon Postgres or local SQLite.",
            constraintSolved:
              "Removed brittle OAuth app-review gatekeeping that kills utility on traditional social schedulers.",
            schemaTitle: "Persistence · DualStorage",
            schema: `type DispatchMode = "COPY_AND_OPEN" | "DIRECT_API" | "NOSTR_NIP07";

// Automatically falls back to ./data/asterisk.db locally
type StorageBackend = "NEON_POSTGRES" | "LOCAL_SQLITE";`,
          },
          {
            id: "ast-webgl",
            step: "04",
            layer: "Three.js 0.181",
            title: "GLSL Domain-Warped fBm Sky",
            summary: "Low-power WebGL shader with wet-edge pooling & paper grain.",
            detail:
              "Dynamically imported Three.js WebGLRenderer computes 3-octave rotated domain-warped fBm washes, exponential pointer displacement, and wet-edge boundary darkening.",
            constraintSolved:
              "Paused automatically offscreen via IntersectionObserver and frozen under prefers-reduced-motion to protect laptop battery.",
            schemaTitle: "GLSL Uniforms · WatercolorSky",
            schema: `uniform float uTime;
uniform vec2  uResolution;
uniform vec2  uPointer;      // exp(-3.6 * dist) wash push
uniform float uWetEdgeDarken;
uniform float uPaperGrain;   // Cold-press tooth multiply`,
          },
          {
            id: "ast-canvas",
            step: "05",
            layer: "HTML5 2D Canvas",
            title: "2D Pigment Bloom & Drip Physics",
            summary: "Multi-lobe dabs, satellite flecks & evaporating water drops.",
            detail:
              "Workspace canvases (WatercolorDripCanvas, StudioPaperCanvas, WetBrushCanvas) paint organic watercolor blooms over Alabaster paper without ever hijacking scroll.",
            constraintSolved:
              "Avoided muddy CSS blur filters and heavy WebGL overhead inside the interactive writing workspace.",
            schemaTitle: "Canvas Particle · PigmentDab",
            schema: `interface PigmentDab {
  x: number; y: number;
  lobes: number;          // Irregular capillary bloom
  radius: number;
  evaporationRate: number; // Fades cleanly back to paper
}`,
          },
        ],
      },
      {
        kind: "journey",
        tabLabel: "Write-Once Publishing Journey",
        actorLabel: "Independent Builder or Writer Sharing Work Across 6 Rooms",
        phases: [
          {
            id: "ast-j1",
            phase: "Phase 01",
            stage: "Write Once in Calm Paper",
            actorGoal: "Share a shipping update without opening six noisy social feeds or a rigid calendar.",
            friction: "Sterile gray schedulers feel like corporate chores and nag users with streaks.",
            uxCraft: "Sunlit Alabaster composing desk with soft ambient water-drop blooms and an optional Rhythm popover.",
            systemState: "Auto-saves draft to Neon Postgres (or local SQLite) and syncs with Hash (#).",
            outcomeNote: "Makes sharing feel like opening a sketchbook rather than a marketing queue.",
          },
          {
            id: "ast-j2",
            phase: "Phase 02",
            stage: "Inspect Per-Room Formatting",
            actorGoal: "Verify how the same note adapts for Threads, X, Facebook, Substack, IG, and Nostr.",
            friction: "Blind copy-paste triggers link throttling on Threads/FB and mid-sentence cuts on X.",
            uxCraft: "Six bespoke watercolor room cards with sky-weather readiness indicators instead of red error alerts.",
            systemState: "Deterministic TypeScript rules isolate URLs into self-replies and split threads at sentence ends.",
            outcomeNote: "Keeps 100% of the author's voice with zero AI ghostwriting.",
          },
          {
            id: "ast-j3",
            phase: "Phase 03",
            stage: "Zero-Friction Media Check",
            actorGoal: "Attach up to 4 screenshots or Pipe visuals without awkward cropping.",
            friction: "Wide desktop screenshots get mangled in Instagram's 4:5 frame.",
            uxCraft: "Inline 4:5 frame check and one-click Pipe artwork picker right inside /app.",
            systemState: "Computes aspect-ratio bounds client-side before publish.",
            outcomeNote: "Prevents visual crop surprises before posting.",
          },
          {
            id: "ast-j4",
            phase: "Phase 04",
            stage: "Instant Copy & Open or Direct Post",
            actorGoal: "Publish immediately—even on day one before configuring OAuth developer apps.",
            friction: "OAuth review gates block indie tools from working on first visit.",
            uxCraft: "Zero-key Copy & Open works on second zero; direct API and Nostr NIP-07 are opt-in.",
            systemState: "Executes clean clipboard/deep-link handoff or direct API dispatch under Apache-2.0.",
            outcomeNote: "Zero-config local dev (port 3400) and immediate day-one utility.",
          },
        ],
      },
    ],
  },

  semi: {
    title: "Opt-In Pipes Memory & Canon-Grounded Voice Blueprint",
    subtitle:
      "How Semi (; - ]) handles uncapped user-owned memory and structured song-explainer grounding on Accént 3.0—while keeping likeness, voice, and companion internals proprietary.",
    views: [
      {
        kind: "architecture",
        tabLabel: "Opt-In Memory & Canon Loop",
        boundaryNote:
          "Privacy & IP Boundary: user memories live in the user's own Pipes library when opted in (zero trace in private mode); likeness & audio remain proprietary.",
        nodes: [
          {
            id: "semi-turn",
            step: "01",
            layer: "Ask Semi Surface",
            title: "Conversation Turn & Privacy Gate",
            summary: "Routes signed-in opt-in members vs. zero-trace private chats.",
            detail:
              "Every conversation checks the member's explicit consent state before touching persistence: private visitors leave zero server trace.",
            constraintSolved:
              "Gave visitors transparent control over whether conversations are remembered or completely ephemeral.",
            schemaTitle: "Request Contract · SemiTurn",
            schema: `interface SemiTurnContext {
  message: string;
  pipesMemberId?: string;
  memoryOptIn: boolean;   // false => zero-trace private mode
  activeTrackSlug?: string;
}`,
          },
          {
            id: "semi-memory",
            step: "02",
            layer: "User-Owned Store",
            title: "Opt-In Uncapped Pipes Recall",
            summary: "Traverses threads stored in the member's own Pipes library.",
            boundaryBadge: "User-Owned · No Retention Cap",
            detail:
              "When signed in with Pipes and opted in, conversations persist in the user's own library so Semi recalls prior threads across sessions without paywalled context caps.",
            constraintSolved:
              "Eliminated artificial chatbot amnesia while keeping memory ownership with the user instead of a closed vendor silo.",
            schemaTitle: "Storage Boundary · MemoryMode",
            schema: `type MemoryPolicy =
  | { mode: "PRIVATE_EPHEMERAL"; persisted: false }
  | { mode: "PIPES_LIBRARY"; owner: "USER"; retentionCap: null };`,
          },
          {
            id: "semi-canon",
            step: "03",
            layer: "Canon Compiler",
            title: "Structured Song & Decoder Canon",
            summary: "Compiles essays, lyrics & Plain-English Decoders from semi-songs.ts.",
            detail:
              "buildSemiSystemInstruction() compiles her discography, lyric notes, and plain-English software glossary directly from typed data so public answers stay grounded.",
            constraintSolved:
              "Prevented factual drift about songs, software concepts, and character boundaries without brittle ad-hoc prompts.",
            schemaTitle: "Canon Module · TrackExplainer",
            schema: `interface TrackCanon {
  slug: string;
  title: string;
  softwareConcept: string; // e.g. open weights, RAG paywalls
  plainEnglishDecoder: string[];
  mp3Url: string;          // Free 320 kbps download
}`,
          },
          {
            id: "semi-surface",
            step: "04",
            layer: "Accént 3.0 Surface",
            title: "Sunlit Sandstone & Automated QA",
            summary: "Warm Sandstone profile + unit-tested zero duplicate stills.",
            detail:
              "Renders the 3-shot living hero montage, listening stage, and song editions on Accént 3.0 with automated unit tests enforcing zero repeated imagery and Playwright E2E checks.",
            constraintSolved:
              "Kept visual continuity and editorial polish high across /, /songs, /gallery, and /about with zero one-off CSS sprawl.",
            schemaTitle: "Quality Gate · SiteInvariants",
            schema: `type SemiSiteChecks = {
  designSystem: "Accént 3.0 (Warm Sandstone #E8E2D5)";
  duplicateStillTolerance: 0;
  openSourceLicense: "Apache-2.0 (site code)";
  proprietaryAssets: "Likeness, voice, audio & companion internals";
};`,
          },
        ],
      },
      {
        kind: "journey",
        tabLabel: "Song-to-Software Learning Journey",
        actorLabel: "Curious Listener Exploring Software Concepts Through Indie-Folk",
        phases: [
          {
            id: "semi-j1",
            phase: "Phase 01",
            stage: "Sunlit Listening Stage",
            actorGoal: "Hear a genuinely musical indie-folk track rather than a tech novelty jingle.",
            friction: "Software education is usually locked in dry engineering blog posts; AI personas often feel plastic.",
            uxCraft: "3-shot living film hero on Warm Sandstone with persistent 320 kbps MP3 listening dock.",
            systemState: "Streams free 320 kbps audio and maintains continuous playback across route transitions.",
            outcomeNote: "Draws non-technical listeners in through warmth and musical craft first.",
          },
          {
            id: "semi-j2",
            phase: "Phase 02",
            stage: "Read the Plain-English Decoder",
            actorGoal: "Understand what the lyrics actually mean (open weights, RAG paywalls, self-custody, syntax).",
            friction: "Listeners enjoy a song's mood without realizing it's a logical explanation of how software works.",
            uxCraft: "Dedicated /songs/[slug] edition pairing full lyrics with essays and Plain-English Decoders.",
            systemState: "Statically generated from typed semi-songs.ts canon for instant page loads.",
            outcomeNote: "Makes technical infrastructure concepts approachable to everyday listeners.",
          },
          {
            id: "semi-j3",
            phase: "Phase 03",
            stage: "Ask Semi a Grounded Follow-Up",
            actorGoal: "Ask a question about a track or concept and get a clear, in-character answer.",
            friction: "Generic chatbots hallucinate lore or snap into corporate assistant boilerplate.",
            uxCraft: "Inline Ask Semi room with clear privacy posture and consistent songwriter voice.",
            systemState: "buildSemiSystemInstruction() grounds responses directly in structured track canon.",
            outcomeNote: "Holds character tone and factual accuracy simultaneously.",
          },
          {
            id: "semi-j4",
            phase: "Phase 04",
            stage: "Opt-In Cross-Session Recall",
            actorGoal: "Continue ongoing conversations over months without losing context or privacy.",
            friction: "Paywalled context windows wipe threads right when a companion becomes useful.",
            uxCraft: "Explicit opt-in toggle connecting to the user's own Pipes library (or staying private).",
            systemState: "Persists opted-in threads inside Pipes with no artificial retention cap.",
            outcomeNote: "Demonstrates user-owned persistent memory in production.",
          },
        ],
      },
    ],
  },

  chicuinaco: {
    title: "Zero-Hostage Client Handover & 3G Static Stack",
    subtitle:
      "How a small hospitality business escaped monthly agency retainers—owning its 4-language static site on GitHub/Vercel and editing locally for $0/mo with BANG! IDE.",
    views: [
      {
        kind: "journey",
        tabLabel: "Zero-Hostage Client Handover",
        actorLabel: "Small-Business Proprietor (Hacienda Chicuinaco) & Rural 3G Visitor",
        phases: [
          {
            id: "chi-j1",
            phase: "Phase 01",
            stage: "Need a Menu or Seasonal Copy Update",
            actorGoal: "Proprietor wants to update seasonal dishes or event patio details immediately.",
            friction: "Traditional agencies charge $75–$200/hr retainers and take days to process a text ticket.",
            uxCraft: "Proprietor opens BANG! IDE locally and describes the edit in plain English.",
            systemState: "On-device local AI (Qwen/Llama) edits structured content while Accént rules guard layout.",
            outcomeNote: "Permanently eliminated $0/mo hostage retainers and developer dependency.",
          },
          {
            id: "chi-j2",
            phase: "Phase 02",
            stage: "Autonomous GitHub & Edge Deploy",
            actorGoal: "Publish updates live across all four languages without touching server config.",
            friction: "Bloated 8MB WordPress themes break plugins and crash on budget 360px phones.",
            uxCraft: "Zero-card Swiss hairline monograph with Cormorant Garamond type and dotted-leader menu.",
            systemState: "Client-owned GitHub repo triggers automated Vite + React static edge build on Vercel.",
            outcomeNote: "100% client-owned codebase and pipeline with <1.2s LCP on 3G cellular.",
          },
          {
            id: "chi-j3",
            phase: "Phase 03",
            stage: "4-Language Discovery Without Auto-Translate Bugs",
            actorGoal: "International travelers read the estate story in EN, ES, FR, or DE accurately.",
            friction: "Chrome/Safari auto-translate mangled 'Hacienda Chicuinaco' into 'Department of Treasury'.",
            uxCraft: "Instant native 4-locale switcher paired with defensive translate='no' brand guards.",
            systemState: "Zero-dependency dictionary + multi-entity JSON-LD (Restaurant, EventVenue, LodgingBusiness).",
            outcomeNote: "Preserves proper estate & botanical names across every browser and search engine.",
          },
          {
            id: "chi-j4",
            phase: "Phase 04",
            stage: "Commission-Free WhatsApp Booking",
            actorGoal: "Reserve a dining table, 100-guest patio banquet, or overnight suite in the visitor's language.",
            friction: "Hardcoded prices clash with seasonal local markets, and booking SaaS takes commissions.",
            uxCraft: "One-tap localized booking buttons for dining, weddings, hikes, and suites.",
            systemState: "Generates language-aware pre-filled WhatsApp deep links directly to estate management.",
            outcomeNote: "Zero SaaS booking fees and instant localized inquiries.",
          },
        ],
      },
      {
        kind: "architecture",
        tabLabel: "3G & 4-Locale Static Stack",
        boundaryNote:
          "Sovereign Client Delivery: 100% client-owned GitHub repo + Vercel edge CDN + offline BANG! local AI editing.",
        nodes: [
          {
            id: "chi-vite",
            step: "01",
            layer: "Static Edge SPA",
            title: "Vite + React Hairline Monograph",
            summary: "Sub-1.2s 3G LCP with resilient 360px fluid typography.",
            detail:
              "Replaces heavy WordPress builders with a lean static bundle, WebP poster streams, and 360px-safe clamp scales on warm sandstone paper.",
            constraintSolved:
              "Eliminated mobile crashes on sub-$100 Central American Android phones over rural 3G towers.",
            schemaTitle: "Performance Budget · EdgeTargets",
            schema: `type ChicuinacoBudget = {
  mobile3gLcp: "< 1.2s";
  minViewportWidthPx: 360;
  monthlyRetainerUsd: 0;
  hosting: "Client-owned GitHub -> Vercel Edge";
};`,
          },
          {
            id: "chi-i18n",
            step: "02",
            layer: "Localization",
            title: "4-Locale Dictionary & notranslate",
            summary: "Instant EN/ES/FR/DE switching with proper-noun shields.",
            detail:
              "Ships a zero-dependency 4-language dictionary and wraps brand/botanical names in translate='no' / class='notranslate'.",
            constraintSolved:
              "Stopped browser auto-translate from turning 'Hacienda' into 'Department of Treasury'.",
            schemaTitle: "i18n Contract · LocaleDictionary",
            schema: `type SupportedLocale = "en" | "es" | "fr" | "de";

interface ProtectedBrandTerm {
  text: "Hacienda Chicuinaco" | "Myroxylon balsamum";
  translate: "no";
  className: "notranslate";
}`,
          },
          {
            id: "chi-seo",
            step: "03",
            layer: "Knowledge Graph",
            title: "Multi-Entity JSON-LD Schema",
            summary: "Restaurant, EventVenue, LodgingBusiness & TouristAttraction.",
            detail:
              "Models all five estate operations in structured JSON-LD so Google and AI travel assistants index the venue accurately.",
            constraintSolved:
              "Unified dining, 100-guest weddings, waterfall hikes, and bálsamo harvesting under one clear graph.",
            schemaTitle: "Structured Data · EstateGraph",
            schema: `{
  "@type": ["Restaurant", "EventVenue", "LodgingBusiness", "TouristAttraction"],
  "maximumAttendeeCapacity": 100,
  "paymentAccepted": ["Cash", "Card", "Bitcoin"]
}`,
          },
          {
            id: "chi-wa",
            step: "04",
            layer: "Booking Protocol",
            title: "Localized WhatsApp Deep Links",
            summary: "Prefilled reservation payloads with $0 SaaS commissions.",
            boundaryBadge: "0% Booking Commission",
            detail:
              "Generates pre-filled WhatsApp messages in the visitor's active language for table reservations, banquets, and overnight stays.",
            constraintSolved:
              "Respected local seasonal pricing culture while eliminating third-party reservation fees.",
            schemaTitle: "Protocol Helper · buildBookingLink",
            schema: `function buildWhatsAppBooking(
  locale: SupportedLocale,
  intent: "dining" | "banquet_100" | "suite"
): string; // https://wa.me/.../?text=<localized>`,
          },
        ],
      },
    ],
  },
};
