"use client";

import React, { useEffect, useId, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronDown, ChevronUp, Network } from "lucide-react";

type ArchTabId = "supervisor" | "qa" | "docgen" | "srs";

interface ArchTab {
  id: ArchTabId;
  code: string;
  label: string;
  title: string;
  summary: string;
  mermaid: string;
}

const ARCH_TABS: readonly ArchTab[] = [
  {
    id: "supervisor",
    code: "01",
    label: "System Supervisor",
    title: "Complete System Architecture (Hierarchical Supervisor)",
    summary:
      "Rather than relying on a single monolithic graph that suffers from state pollution and context explosion, a top-level Supervisor orchestrates three independent, bounded subgraphs backed by a shared resilience layer.",
    mermaid: `flowchart TD
    User(["User Query / Request"]) --> Sup["Doxer Supervisor / Intent Router"]

    subgraph SupervisorGraph ["Hierarchical Supervisor Layer"]
        Sup -->|"Classify Query<br/>(Structured Pydantic)"| Decision{"Route Decision"}
        Decision -->|"route == 'qa'"| QA["QA Agent Subgraph"]
        Decision -->|"route == 'doc_gen'"| DocGen["Doc Writer Agent Subgraph"]
        Decision -->|"route == 'srs'"| SRS["SRS Gen Agent Subgraph"]
    end

    subgraph SharedServices ["Shared Resilience & Services Layer"]
        Registry["Service Registry (Tavily, GitHub API, Chroma)"]
        Failover["Multi-Key Gemini Failover (8 Keys)"]
        Checkpointer["LangGraph Checkpointer (Thread Persistence)"]
        CB["Circuit Breaker & Jittered Backoff"]
    end

    QA -.-> SharedServices
    DocGen -.-> SharedServices
    SRS -.-> SharedServices

    QA --> FinalOutput(["Synthesized Response / Deliverable"])
    DocGen --> FinalOutput
    SRS --> FinalOutput`,
  },
  {
    id: "qa",
    code: "02",
    label: "QA Subgraph",
    title: "QA Agent Subgraph (Direct, Web & Codebase RAG)",
    summary:
      "Provides fast technical answers, live web intelligence, and syntax-aware codebase retrieval, hardened against LLM schema failures via an automated repair loop and circuit-breaker fallback.",
    mermaid: `flowchart TD
    QA_Start(["START (Query)"]) --> IntentNode["classify_intent<br/>(Structured Pydantic with Date Anchor)"]

    IntentNode --> RepairCheck{"Structured Output<br/>Valid?"}
    RepairCheck -->|"Invalid & Attempts < 2"| RepairLoop["Repair Loop<br/>(Feed JSON error to LLM)"]
    RepairLoop --> IntentNode
    RepairCheck -->|"Attempts Exhausted"| CircuitBreaker["Circuit Breaker Tripped<br/>(Fallback to 'direct')"]

    RepairCheck -->|"Valid"| RouterEdge{"Route Selection"}
    CircuitBreaker --> RouterEdge

    RouterEdge -->|"route == 'direct'"| DirectNode["answer_direct<br/>(Language Semantics, Algorithms, Definitions)"]

    RouterEdge -->|"route == 'web_search'"| QueryOpt["query_optimizer_and_cleaner<br/>(Regex noise stripping & keyword expansion)"]
    QueryOpt --> TavilyFetch["tavily_search_fetch<br/>(Advanced search + Jittered Exponential Backoff)"]
    TavilyFetch --> ContextCompressor["contextual_compressor<br/>(Extract query-relevant facts from raw HTML snippets)"]
    ContextCompressor --> WebSynth["synthesize_web_answer<br/>(Grounded synthesis with citation footnotes)"]

    RouterEdge -->|"route == 'rag'"| GitIngest["code_ingestion_pipeline<br/>(GitLoader with lockfile/binary/media filters)"]
    GitIngest --> SyntaxSplitter["syntax_aware_splitter<br/>(LangChain Language Enum chunking: Python, TS, Go, Rust)"]
    SyntaxSplitter --> ChromaQuery["vector_retriever<br/>(Chroma Vector DB + mistral-embed)"]
    ChromaQuery --> RAGSynth["synthesize_rag_answer<br/>(Code citations: file_path, line numbers, symbols)"]

    DirectNode --> QA_End(["END (QAState.answer)"])
    WebSynth --> QA_End
    RAGSynth --> QA_End`,
  },
  {
    id: "docgen",
    code: "03",
    label: "DocGen (Arch D)",
    title: "Doc Writer Agent Subgraph (Architecture D)",
    summary:
      "Pairs a zero-LLM deterministic repository map seed with bounded, sufficiency-gated parallel Send() specialists (GitHub, Local Python AST, Web) and an independent Grounding Critic refinement loop.",
    mermaid: `flowchart TD
    Doc_Start(["START (Repo URL / Local Path + Topic)"]) --> RepoMapNode["repo_map_generator<br/>(Deterministic Seed: File Tree & AST Skeleton)"]

    RepoMapNode --> RouterNode["doc_intent_router<br/>(Archetype: Architecture | API Reference | Tutorial)"]

    RouterNode --> FanOut{"LangGraph Send()<br/>Parallel Dispatch"}

    subgraph GH_Specialist ["GitHub Specialist Subgraph"]
        GH_Explore["gh_explore<br/>(Remote Tree / Content Fetch)"] --> GH_Gate{"gh_sufficiency_gate<br/>(Confidence Score & Missing Areas)"}
        GH_Gate -->|"is_sufficient == False & Hop < 3"| GH_Explore
        GH_Gate -->|"is_sufficient == True or Hop == 3"| GH_Pack["Emit GitHubEvidencePackage"]
    end

    subgraph FS_Specialist ["FileSystem (Local) Specialist Subgraph"]
        FS_Explore["fs_explore<br/>(Local Module Inspection)"] --> AST_Extractor["ast_symbol_extractor<br/>(Deterministic Python AST: Routes, Signatures, Models)"]
        AST_Extractor --> FS_Gate{"fs_sufficiency_gate<br/>(Signature Completeness & Hop < 3)"}
        FS_Gate -->|"is_sufficient == False & Hop < 3"| FS_Explore
        FS_Gate -->|"is_sufficient == True or Hop == 3"| FS_Pack["Emit FSEvidencePackage"]
    end

    subgraph Web_Specialist ["Web Research Specialist Subgraph"]
        Web_Explore["web_explore<br/>(Tavily Docs & Official Specs)"] --> Web_Gate{"web_sufficiency_gate<br/>(Claim Corroboration & Hop < 3)"}
        Web_Gate -->|"is_sufficient == False & Hop < 3"| Web_Explore
        Web_Gate -->|"is_sufficient == True or Hop == 3"| Web_Pack["Emit WebEvidencePackage"]
    end

    FanOut -->|"needs_github"| GH_Explore
    FanOut -->|"needs_filesystem"| FS_Explore
    FanOut -->|"needs_web"| Web_Explore

    GH_Pack --> Aggregator["evidence_aggregator<br/>(Merges Evidence into MergedEvidenceContext)"]
    FS_Pack --> Aggregator
    Web_Pack --> Aggregator

    Aggregator --> TemplateDocGen["template_aware_docgen<br/>(Synthesize Draft using Archetype Prompt Template)"]

    TemplateDocGen --> GroundingCritic["grounding_critic<br/>(Audit Draft against Evidence: Detect Hallucinations & Bad Signatures)"]

    GroundingCritic --> GroundingEdge{"is_grounded?"}
    GroundingEdge -->|"No & Refinement Count < 2"| TargetedRefine["targeted_refinement_node<br/>(Execute 1-2 Specific Gap Queries)"]
    TargetedRefine --> Aggregator
    GroundingEdge -->|"Yes OR Max Refinements"| FinalEmitter["final_doc_emitter<br/>(Clean Grounded Markdown with Citations)"]

    FinalEmitter --> Doc_End(["END (Final Document)"])`,
  },
  {
    id: "srs",
    code: "04",
    label: "SRS (Arch B)",
    title: "SRS Generation Subagent (Architecture B)",
    summary:
      "Two-phase composed subgraph (Clarification + Generation) aligned with IEEE 830-1998, featuring Zero-LLM interrupt() nodes, O(1) flat-cost delta merging, and compiler-in-the-loop Mermaid repair.",
    mermaid: `flowchart TD
    subgraph ParentGraph ["Parent SRS Subagent Graph"]
        Parent_Start(["START (User SRS Ask)"]) --> RunClarification["run_clarification<br/>(Executes Clarification Subgraph)"]
        RunClarification --> ParentTransition{"route_parent_transition<br/>(Status Check)"}
        ParentTransition -->|"status == 'failed'"| Parent_Failed(["END (Failed)"])
        ParentTransition -->|"status == 'completed'<br/>(Frozen RequirementsModel + Unresolved Gaps)"| RunGeneration["run_generation<br/>(Executes Generation Subgraph)"]
        RunGeneration --> Parent_End(["END (SRSSubagentResponse: IEEE 830 Doc + Diagrams)"])
    end

    subgraph ClarificationSubgraph ["Phase 1: Clarification Subgraph (Stateful HITL)"]
        Clar_Start(["START"]) --> InitAnalysis["analyze_initial_requirements<br/>(Extract Explicit Facts into RequirementsModel)"]
        InitAnalysis --> CheckComplete["check_completeness<br/>(IEEE 830 Auditor: Actors, FRs, NFRs, Constraints)"]
        CheckComplete --> RouteCompleteness{"route_after_completeness"}
        RouteCompleteness -->|"is_complete == True"| Clar_End(["END (Requirements Saturated)"])
        RouteCompleteness -->|"turn_count >= max_turns"| TurnCapExit["Capture missing areas into unresolved_gaps"] --> Clar_End
        RouteCompleteness -->|"Ambiguities Exist"| AskQuestion["ask_question<br/>(PURE ZERO-LLM INTERRUPT: answer = interrupt(next_q))"]
        AskQuestion -->|"Human Resumes via Command(resume=answer)"| UpdateReqs["update_requirements<br/>(Flat-Cost Delta Merger: Model + Latest Answer)"]
        UpdateReqs --> CheckComplete
    end

    subgraph GenerationSubgraph ["Phase 2: Generation Subgraph (Parallel Workers + Compiler)"]
        Gen_Start(["START (Receives Frozen Requirements)"]) --> GenOutline["generate_outline<br/>(Hierarchical IEEE 830 Outline)"]
        GenOutline --> FanOutSections{"LangGraph Send()<br/>Parallel Section Fan-Out"}

        subgraph ParallelSectionWorkers ["Parallel Generative Workers"]
            Sec1["generate_section (1.0 Intro)"]
            Sec2["generate_section (2.0 Description)"]
            Sec3["generate_section (3.0 Features)"]
            Sec4["generate_section (4.0 Interfaces)"]
            Sec5["generate_section (5.0 NFRs)"]
        end

        FanOutSections --> Sec1 & Sec2 & Sec3 & Sec4 & Sec5
        Sec1 & Sec2 & Sec3 & Sec4 & Sec5 --> SectionReducer["operator.add Reducer<br/>(Aggregates SectionDrafts)"]

        SectionReducer --> PlanDiagrams["determine_diagrams<br/>(Plan Architecture, Sequence, ERD, State Diagrams)"]
        PlanDiagrams --> FanOutDiagrams{"LangGraph Send()<br/>Parallel Diagram Fan-Out"}

        subgraph ParallelDiagramWorkers ["Parallel Diagram Workers"]
            DiagWorker["generate_diagram<br/>(Synthesize Mermaid Code)"] --> DiagValidator{"validate_diagram_syntax<br/>(Compiler-in-the-Loop)"}
            DiagValidator -->|"Syntax Error & Repairs < 3"| DiagRepair["Repair Diagram Syntax<br/>(Compiler Error Feedback)"]
            DiagRepair --> DiagValidator
            DiagValidator -->|"Syntax Valid"| DiagSuccess["ValidatedDiagram (is_valid=True)"]
            DiagValidator -->|"Repairs Exhausted"| DiagFallback["Diagram Placeholder + Warning"]
        end

        FanOutDiagrams --> DiagWorker
        DiagSuccess & DiagFallback --> Assembler["assemble_document<br/>(Deterministic Zero-LLM Assembly + Manifest + Appendix)"]
        Assembler --> Gen_End(["END (Assembled Final SRS Markdown)"])
    end

    RunClarification -.-> Clar_Start
    Clar_End -.-> ParentTransition
    RunGeneration -.-> Gen_Start
    Gen_End -.-> Parent_End`,
  },
];

function MermaidDiagram({ chart, idKey }: { chart: string; idKey: string }) {
  const reactId = useId().replace(/:/g, "");
  const [svgHtml, setSvgHtml] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function renderChart() {
      try {
        setError(null);
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: "base",
          securityLevel: "loose",
          flowchart: {
            useMaxWidth: true,
            htmlLabels: true,
            curve: "basis",
          },
          themeVariables: {
            background: "#FFFFFF",
            primaryColor: "#F3F3F1",
            primaryTextColor: "#090d16",
            primaryBorderColor: "#090d16",
            lineColor: "#334155",
            secondaryColor: "#F1F5F9",
            tertiaryColor: "#FFFFFF",
            clusterBkg: "#F3F3F1",
            clusterBorder: "#CBD5E1",
            edgeLabelBackground: "#FFFFFF",
            fontFamily: "var(--font-sans), ui-sans-serif, system-ui, sans-serif",
            fontSize: "13px",
          },
        });

        const renderId = `mermaid-${idKey}-${reactId}-${Date.now()}`;
        const { svg } = await mermaid.render(renderId, chart);
        if (!cancelled) {
          setSvgHtml(svg);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to render Mermaid diagram");
        }
      }
    }

    renderChart();
    return () => {
      cancelled = true;
    };
  }, [chart, idKey, reactId]);

  if (error) {
    return (
      <pre className="rounded-xl bg-white border border-slate-200 p-4 text-xs font-mono text-slate-700 overflow-x-auto">
        {chart}
      </pre>
    );
  }

  if (!svgHtml) {
    return (
      <div className="w-full min-h-[260px] rounded-2xl bg-white border border-slate-200/90 flex items-center justify-center">
        <div className="w-6 h-6 rounded-full border-2 border-[#090d16]/20 border-t-[#090d16] animate-spin" />
      </div>
    );
  }

  return (
    <div
      className="w-full overflow-x-auto rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-6 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
      dangerouslySetInnerHTML={{ __html: svgHtml }}
    />
  );
}

export default function AgentArchitectureDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ArchTabId>("supervisor");
  const shouldReduceMotion = Boolean(useReducedMotion());

  const currentTab = ARCH_TABS.find((t) => t.id === activeTab) ?? ARCH_TABS[0];

  return (
    <div className="mt-10 sm:mt-12 pt-8 border-t border-slate-200/80">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-slate-500 block mb-1">
            MULTI-AGENT BLUEPRINT
          </span>
          <p className="text-sm font-sans text-slate-600">
            Inspect the Hierarchical Supervisor and its three bounded LangGraph subgraphs.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#090d16] text-white hover:bg-neutral-800 font-inter font-semibold text-xs sm:text-sm transition-colors duration-150 shadow-xs cursor-pointer shrink-0"
        >
          <Network className="w-4 h-4" />
          <span>{isOpen ? "Hide Agent Architecture" : "View Agent Architecture"}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="doxer-agent-architecture"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0.12 } }
                : { opacity: 0, y: 8, transition: { duration: 0.18, ease: "easeOut" } }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 rounded-[24px] border border-slate-200/90 bg-[#F3F3F1] p-5 sm:p-8"
          >
            {/* Architecture Subgraph Tabs */}
            <div className="flex flex-wrap gap-2 pb-6 border-b border-slate-200/80">
              {ARCH_TABS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-semibold transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? "bg-[#090d16] text-white"
                        : "bg-white text-slate-700 border border-slate-200/90 hover:border-[#090d16]/30"
                    }`}
                  >
                    <span className={isActive ? "text-neutral-400" : "text-slate-400"}>
                      {tab.code}
                    </span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Mermaid Architecture Diagram */}
            <div className="pt-6 flex flex-col gap-5">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-sora text-[#090d16] tracking-tight">
                  {currentTab.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 font-sans leading-relaxed mt-2 max-w-3xl">
                  {currentTab.summary}
                </p>
              </div>

              <MermaidDiagram chart={currentTab.mermaid} idKey={currentTab.id} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
