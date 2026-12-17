import { Fragment, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowRight, ShieldCheck, Layers, Route } from "lucide-react";
import type {
  ArchitectureView,
  CaseStudyBlueprint,
  JourneyView,
} from "@/data/case-study-diagrams";

const EASE = [0.16, 1, 0.3, 1] as const;

function ArchitecturePanel({ view }: { view: ArchitectureView }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeNode = view.nodes[selectedIdx] ?? view.nodes[0];

  if (!activeNode) return null;

  return (
    <div>
      {view.boundaryNote && (
        <div className="mb-6 flex items-start gap-3 rounded-[10px] border border-[#C5B7A2] bg-[#F4EFE6] px-4 py-3 text-[13px] sm:text-sm leading-relaxed text-[#281B16]">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[#B81468]"
            aria-hidden="true"
          />
          <span className="font-mono text-[13px] text-[#3A2A22]">
            {view.boundaryNote}
          </span>
        </div>
      )}

      {/* Node rail: horizontal flow on desktop (lg+), vertical spine on mobile/tablet */}
      <div
        role="tablist"
        aria-label={`${view.tabLabel} architecture nodes`}
        className="flex flex-col lg:flex-row lg:items-stretch gap-2 lg:gap-2.5"
      >
        {view.nodes.map((node, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <Fragment key={node.id}>
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-testid={`blueprint-node-${idx}`}
                onClick={() => setSelectedIdx(idx)}
                className={`min-h-[44px] flex-1 text-left rounded-[10px] p-4 transition-all duration-200 cursor-pointer flex flex-col justify-between border ${
                  isSelected
                    ? "bg-[#281B16] text-[#F4EFE6] border-[#FE299E] ring-2 ring-[#FE299E]/40 shadow-md"
                    : "bg-[#F4EFE6] text-[#281B16] border-[#C5B7A2] hover:border-[#281B16] hover:bg-[#FAF6F0]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[13px] tracking-[0.06em]">
                    <span
                      className={
                        isSelected
                          ? "font-bold text-[#FE299E]"
                          : "font-semibold text-[#B81468]"
                      }
                    >
                      {node.step}
                    </span>
                    <span
                      className={
                        isSelected ? "text-[#D3C7B5]" : "text-[#5C4840]"
                      }
                    >
                      {node.layer}
                    </span>
                  </div>
                  <div className="mt-2 font-sans text-base font-semibold leading-snug">
                    {node.title}
                  </div>
                  <p
                    className={`mt-1.5 text-[14px] leading-snug ${
                      isSelected ? "text-[#E6DDD3]" : "text-[#5C4840]"
                    }`}
                  >
                    {node.summary}
                  </p>
                </div>
                {node.boundaryBadge && (
                  <div
                    className={`mt-3 pt-2.5 border-t font-mono text-[13px] font-medium ${
                      isSelected
                        ? "border-[#4A3830] text-[#FE299E]"
                        : "border-[#D3C7B5] text-[#B81468]"
                    }`}
                  >
                    {node.boundaryBadge}
                  </div>
                )}
              </button>

              {idx < view.nodes.length - 1 && (
                <div
                  className="flex items-center justify-center py-0.5 lg:py-0 text-[#B81468]"
                  aria-hidden="true"
                >
                  <ArrowDown className="h-4 w-4 lg:hidden" />
                  <ArrowRight className="hidden h-4 w-4 lg:block shrink-0" />
                </div>
              )}
            </Fragment>
          );
        })}
      </div>

      {/* Inspector Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: EASE }}
          data-testid="blueprint-inspector"
          className="mt-6 rounded-[14px] bg-[#1A1412] text-[#F4EFE6] border border-[#3A2E28] p-5 sm:p-7 grid lg:grid-cols-12 gap-6 lg:gap-8"
        >
          <div className="lg:col-span-6 min-w-0 flex flex-col justify-between gap-5">
            <div>
              <div className="font-mono text-[13px] uppercase tracking-[0.14em] text-[#FE299E] font-semibold">
                {activeNode.step} · {activeNode.layer}
              </div>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-light leading-tight text-[#FAF6F0]">
                {activeNode.title}
              </h3>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#E6DDD3]">
                {activeNode.detail}
              </p>
            </div>

            <div className="pt-4 border-t border-[#3A2E28]">
              <div className="font-mono text-[13px] uppercase tracking-[0.12em] text-[#D3C7B5]">
                Constraint solved
              </div>
              <p className="mt-1.5 text-[15px] leading-[1.6] text-[#FAF6F0]">
                {activeNode.constraintSolved}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col min-w-0">
            <div className="font-mono text-[13px] text-[#D3C7B5] mb-2">
              {activeNode.schemaTitle}
            </div>
            <pre className="flex-1 overflow-x-auto rounded-[10px] bg-[#110C0A] border border-[#3A2E28] p-4 font-mono text-[13px] leading-[1.6] text-[#F2EAE0] max-w-full">
              <code>{activeNode.schema}</code>
            </pre>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function JourneyPanel({ view }: { view: JourneyView }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activePhase = view.phases[selectedIdx] ?? view.phases[0];

  if (!activePhase) return null;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#C5B7A2] pb-4">
        <div className="font-mono text-[13px] text-[#5C4840]">
          <span className="font-semibold text-[#B81468] uppercase tracking-[0.12em] mr-2">
            Actor
          </span>
          <span className="text-[#281B16]">{view.actorLabel}</span>
        </div>
        <div className="font-mono text-[13px] text-[#5C4840]">
          Select any phase to inspect UX &amp; system state
        </div>
      </div>

      {/* Phase selector strip (accessible on mobile + desktop) */}
      <div
        role="tablist"
        aria-label={`${view.tabLabel} phases`}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {view.phases.map((p, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={`blueprint-phase-${idx}`}
              onClick={() => setSelectedIdx(idx)}
              className={`min-h-[44px] text-left rounded-[10px] p-4 transition-all duration-200 cursor-pointer border ${
                isSelected
                  ? "bg-[#281B16] text-[#F4EFE6] border-[#FE299E] ring-2 ring-[#FE299E]/40 shadow-md"
                  : "bg-[#F4EFE6] text-[#281B16] border-[#C5B7A2] hover:border-[#281B16] hover:bg-[#FAF6F0]"
              }`}
            >
              <div
                className={`font-mono text-[13px] font-semibold uppercase tracking-[0.12em] ${
                  isSelected ? "text-[#FE299E]" : "text-[#B81468]"
                }`}
              >
                {p.phase}
              </div>
              <div className="mt-1.5 font-serif text-xl leading-snug">
                {p.stage}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Phase Swimlane Matrix */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePhase.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: EASE }}
          data-testid="blueprint-journey-detail"
          className="mt-6"
        >
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#C5B7A2] divide-y sm:divide-y-0 sm:gap-px bg-[#C5B7A2] rounded-[12px] overflow-hidden border">
            <div className="bg-[#F4EFE6] p-5">
              <dt className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-[#B81468]">
                01 · Actor &amp; Goal
              </dt>
              <dd className="mt-2.5 text-[15px] leading-[1.6] text-[#281B16]">
                {activePhase.actorGoal}
              </dd>
            </div>

            <div className="bg-[#F4EFE6] p-5">
              <dt className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5C4840]">
                02 · Legacy Friction
              </dt>
              <dd className="mt-2.5 text-[15px] leading-[1.6] text-[#4A3A32]">
                {activePhase.friction}
              </dd>
            </div>

            <div className="bg-[#F4EFE6] p-5">
              <dt className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-[#281B16]">
                03 · Interface &amp; UX Craft
              </dt>
              <dd className="mt-2.5 text-[15px] leading-[1.6] text-[#281B16]">
                {activePhase.uxCraft}
              </dd>
            </div>

            <div className="bg-[#F4EFE6] p-5">
              <dt className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-[#2D8A4E]">
                04 · System State
              </dt>
              <dd className="mt-2.5 text-[15px] leading-[1.6] text-[#281B16]">
                {activePhase.systemState}
              </dd>
            </div>
          </dl>

          {/* Outcome / Design Decision Callout */}
          <div className="mt-4 rounded-[12px] bg-[#1A1412] text-[#F4EFE6] border border-[#3A2E28] px-5 py-4 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5">
            <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#FE299E] shrink-0">
              Design outcome
            </span>
            <p className="text-[16px] leading-[1.55] text-[#FAF6F0]">
              {activePhase.outcomeNote}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function BlueprintStage({
  blueprint,
}: {
  blueprint: CaseStudyBlueprint;
}) {
  const [activeViewIdx, setActiveViewIdx] = useState(0);
  const currentView = blueprint.views[activeViewIdx] ?? blueprint.views[0];

  if (!currentView) return null;

  return (
    <section
      data-testid="blueprint-stage"
      className="px-5 sm:px-10 lg:px-16 py-16 sm:py-24 bg-[#DFD3C0]/65 border-y border-[#C5B7A2]"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-[#C5B7A2]">
          <div>
            <div className="font-mono text-[13px] uppercase tracking-[0.16em] font-semibold text-[#B81468] mb-3">
              <span className="text-[#FE299E] mr-2">&gt;_</span>
              {blueprint.eyebrow ?? "Interactive Systems & Journey Blueprint"}
            </div>
            <h2 className="font-serif font-light text-4xl sm:text-5xl tracking-[-0.025em] text-[#281B16]">
              {blueprint.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C4840] max-w-[62ch]">
              {blueprint.subtitle}
            </p>
          </div>

          {blueprint.views.length > 1 && (
            <div
              role="tablist"
              aria-label="Blueprint view switcher"
              className="flex flex-wrap gap-2.5 shrink-0"
            >
              {blueprint.views.map((view, idx) => {
                const isActive = idx === activeViewIdx;
                return (
                  <button
                    key={view.tabLabel}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-testid={`blueprint-lens-${idx}`}
                    onClick={() => setActiveViewIdx(idx)}
                    className={`min-h-[44px] inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-[6px] font-sans text-[13px] sm:text-sm font-semibold cursor-pointer transition-colors border ${
                      isActive
                        ? "bg-[#B81468] text-white border-[#B81468] shadow-sm"
                        : "bg-[#F4EFE6] text-[#281B16] border-[#C5B7A2] hover:border-[#281B16] hover:bg-[#FAF6F0]"
                    }`}
                  >
                    {view.kind === "architecture" ? (
                      <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Route className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{view.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {currentView.kind === "architecture" ? (
          <ArchitecturePanel key={currentView.tabLabel} view={currentView} />
        ) : (
          <JourneyPanel key={currentView.tabLabel} view={currentView} />
        )}
      </div>
    </section>
  );
}
