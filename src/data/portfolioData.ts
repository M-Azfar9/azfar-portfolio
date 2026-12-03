export interface ProjectCaseStudySection {
  title: string;
  narrative: string;
  highlights: string[];
}

export interface ProjectBenchmark {
  label: string;
  value: string;
  detail: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  role?: string;
  category: "ai" | "mobile" | "ml";
  description: string[];
  overview?: string[];
  benchmarks?: ProjectBenchmark[];
  caseStudySections?: ProjectCaseStudySection[];
  metrics?: string;
  technologies: string[];
  githubUrl?: string;
  huggingfaceUrl?: string;
  liveUrl?: string;
  image?: string;
  tagLabel?: string;
}

export interface ExperienceProgression {
  role: string;
  period: string;
  note?: string;
}

export interface ExperienceDetailSection {
  title: string;
  points: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary?: string;
  progression?: ExperienceProgression[];
  description: string[];
  detailedSections?: ExperienceDetailSection[];
  technologies: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  url: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  location: string;
  gpaOrGrade: string;
  courses: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    role: string;
    eyebrow: string;
    tagline: string;
    location: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    resumeUrl: string;
    status: string;
    bio: string;
  };
  achievements: {
    title: string;
    event: string;
    organization: string;
    detail: string;
  }[];
  skills: {
    category: string;
    items: string[];
  }[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "MUHAMMAD AZFAR",
    role: "AI Engineer & Flutter Developer",
    eyebrow: "Open to Full-Time & Remote · Let's talk →",
    tagline: "AGENTIC AI SYSTEMS · LLM EVALUATION · MOBILE ARCHITECTURE",
    location: "Islamabad, Pakistan",
    email: "azfaransari55@gmail.com",
    phone: "+92 318 2566989",
    github: "https://github.com/M-Azfar9",
    linkedin: "https://www.linkedin.com/in/muhammad-azfar-687304288",
    resumeUrl: "https://drive.google.com/file/d/1FYFWGsPbvHTVkmfRPPiPSfOlbky7GoOd/view?usp=sharing",
    status: "NUST · Open for Opportunities",
    bio: "Python and AI Engineer & Flutter Developer (Software Engineering undergraduate at NUST, Islamabad) building production-oriented Generative AI systems and scalable cross-platform mobile apps. Hands-on expertise in LangGraph, LangChain, MCP, RAG architectures, LLM evaluation (LangSmith, DeepEval), fine-tuning (LoRA/PEFT), and enterprise Flutter development.",
  },

  achievements: [
    {
      title: "Winner",
      event: "Code Connect 2025 AI Hackathon",
      organization: "NUST",
      detail: "1st place among 20+ teams across universities, delivering a production-ready AI solution under intense competition pressure.",
    },
    {
      title: "Runner-Up (2nd Place)",
      event: "DevCon AI Hackathon",
      organization: "MCS NUST",
      detail: "Recognized for system architecture quality, technical depth, and collaborative engineering.",
    },
  ],

  skills: [
    {
      category: "Generative AI & LLM Systems",
      items: [
        "LangGraph",
        "LangChain",
        "Model Context Protocol (MCP)",
        "Agentic RAG",
        "Multi-Agent Swarms",
        "Tool Calling & Routing",
        "Human-in-the-Loop (HITL)",
        "LangSmith",
        "DeepEval",
        "LLM-as-a-Judge",
        "Prompt Injection & Guardrails",
        "Checkpointing & State Persistence",
      ],
    },
    {
      category: "Mobile Development (Flutter & Dart)",
      items: [
        "Flutter",
        "Dart",
        "Riverpod",
        "Firebase (Auth, Firestore, FCM, Storage)",
        "Google Maps SDK",
        "REST API Integration",
        "Isar Offline Database",
        "Supabase (Auth, Realtime, Storage)",
        "PostGIS",
        "Clean Architecture",
      ],
    },
    {
      category: "Fine-Tuning & Deep Learning",
      items: [
        "PyTorch",
        "Hugging Face Transformers",
        "PEFT & LoRA / QLoRA",
        "Supervised Fine-Tuning (SFT)",
        "TRL",
        "TensorFlow & Keras",
        "CNNs, RNNs, LSTMs, GRUs",
        "Quantization (INT4/INT8/FP16)",
        "Transfer Learning",
      ],
    },
    {
      category: "Retrieval, Search & ML",
      items: [
        "FAISS",
        "Qdrant",
        "ChromaDB",
        "Vector Embeddings (BGE, Gemini)",
        "Hybrid Search & Reranking",
        "Scikit-learn",
        "XGBoost",
        "CatBoost",
        "LightGBM",
      ],
    },
    {
      category: "Backend, Cloud & Engineering",
      items: [
        "FastAPI",
        "Python (Async, Pydantic)",
        "PostgreSQL",
        "MongoDB",
        "AWS",
        "Docker",
        "Git & GitHub Actions (CI/CD)",
        "Vercel",
      ],
    },
  ],

  projects: [
    {
      id: "doxer-ai",
      title: "Doxer AI: Autonomous Multi-Agent Developer Assistant",
      subtitle:
        "A Claude Code-style interactive terminal assistant powered by LangGraph, ChromaDB, and DeepEval for Hybrid Code/Web RAG, AST-grounded codebase analysis, and stateful IEEE 830 requirements engineering.",
      category: "ai",
      image: "/Projects-SS/Doxer-AI.webp",
      tagLabel: "Agentic AI & LLMs",
      description: [
        "Built a hierarchical LangGraph supervisor that routes developer requests across Hybrid Code/Web RAG, AST-grounded codebase intelligence, and stateful Human-in-the-Loop (HITL) IEEE 830 requirements engineering.",
        "Eliminated quadratic token burn and redundant replay LLM calls during multi-turn requirements elicitation via a Zero-LLM interrupt() node and O(1) delta state merging, verified with 100% checkpointer resumption across simulated restarts.",
        "Hardened local execution with strict workspace sandboxing (100% block rate on path traversal, symlinks, and .env files), automatic 8-key Gemini API failover, and a 23-phase DeepEval + LangSmith regression gate reaching 93.33% pass rate.",
      ],
      overview: [
        "Most AI coding tools wrap a single prompt or basic vector search around a chat loop. On real software repositories, that approach misses whole-system architecture, invents function signatures that do not exist, and wastes huge amounts of tokens re-reading long conversations.",
        "Doxer AI solves this by acting like a structured engineering team inside an interactive CLI. A central supervisor inspects each request and dispatches it to one of three specialized, fault-tolerant subgraphs: Hybrid Q&A for live web and codebase answers, AST-grounded Codebase Intelligence for verified architecture docs, or a stateful Requirements Gathering Engineer that interviews stakeholders and compiles IEEE 830 specifications with auto-repaired Mermaid diagrams.",
      ],
      benchmarks: [
        {
          label: "Routing Accuracy",
          value: "100.0%",
          detail: "Phase 23 regression suite (95.0% standalone across 20 cases)",
        },
        {
          label: "Regression Pass Rate",
          value: "93.33%",
          detail: "Up from 80.0% baseline (+13.33% across 15 Golden Master cases)",
        },
        {
          label: "Web RAG Relevancy",
          value: "96.7%",
          detail: "Up from 53.3% baseline across 30 complex technical queries",
        },
        {
          label: "Sandbox & Safety",
          value: "100.0%",
          detail: "Zero traversal, symlink, .env, or prompt-injection breaches",
        },
      ],
      caseStudySections: [
        {
          title: "Hierarchical Supervisor & Hybrid RAG Pipeline",
          narrative:
            "Instead of forcing one prompt to handle every task, a top-level Pydantic-validated supervisor classifies developer intent (with self-repair loops) and routes across Direct Technical Reasoning, Real-Time Web Intelligence, and Syntax-Aware Codebase RAG. A 3-layer ingestion filter strips binaries, lockfiles, and build artifacts before indexing into ChromaDB with mistral-embed, while web search combines regex query expansion, HTML boilerplate removal, and LLM contextual compression.",
          highlights: [
            "QA intent routing improved from 94.0% to 98.0% (0.984 G-Eval across 50 cases), while web search contextual relevancy jumped from 53.3% (0.6388) to 96.7% (0.9267) across 30 complex queries.",
            "Code Vector Retriever achieved 100% Hit Rate@4, 0.950 MRR, 0.900 contextual recall, and 100% metadata injection defense (15 cases), paired with 0.9838 answer faithfulness (20/20 pass rate) so responses stay concise and citation-grounded.",
          ],
        },
        {
          title: "Stateful Requirements Gathering Engineer (Zero-LLM Interrupts)",
          narrative:
            "To turn vague product ideas into formal IEEE 830 software specifications without blowing up token costs, a two-phase composed subgraph interviews developers over multiple turns. Question formulation is decoupled from the interrupt() node so graph replay on Command(resume=...) triggers zero redundant LLM calls, and each turn merges only the structured RequirementsModel and latest Q&A pair in O(1) flat cost instead of re-sending growing conversation logs.",
          highlights: [
            "Parallel Send() workers draft specification sections and run up to 3 compiler-in-the-loop repair cycles on generated Mermaid architecture, sequence, and ERD diagrams before final assembly.",
            "Verified 100% checkpointer state resumption across simulated process restarts and 100% G-Eval compliance on Turn 1 architectural elicitation (0.90 score), keeping per-turn token cost constant and crash-safe.",
          ],
        },
        {
          title: "AST-Grounded Codebase Intelligence & Grounding Critic",
          narrative:
            "Vector search alone struggles to explain holistic repository architecture or exact API contracts. Architecture D starts from a zero-LLM deterministic repository map seed and dispatches parallel Send() specialists (GitHub MCP/REST, local Python AST symbol extraction for exact route decorators, parameters, and return types, and Web) bounded by sufficiency gates (max_hops=3), followed by an independent grounding_critic that audits outputs against real AST signatures.",
          highlights: [
            "Surpassed the v1 baseline (91.67% completeness, 93.67% quality) by reaching 100.0% completeness, 100.0% structural compliance, 86.7% certified evidence grounding, and 96.0% overall quality across API Reference, Architecture Explainer, and Quickstart benchmarks.",
            "Ensures generated technical guides and API references reflect actual codebase symbols rather than model guesswork.",
          ],
        },
        {
          title: "Workspace Sandboxing, Multi-Key Failover & Chaos Resilience",
          narrative:
            "Running an autonomous assistant against real local repositories demands strict guardrails and fault tolerance. SandboxManager enforces workspace boundaries inside the interactive CLI, blocking path traversals (../), symlink or junction escapes, and sensitive files like .env, while MultiKeyGeminiLLM automatically rotates across an 8-key Gemini pool on HTTP 429 rate limits with jittered exponential backoff and graceful offline fallbacks.",
          highlights: [
            "Passed 100% of the 15-case Sandbox Security suite with 100% allowed-path resolution and 0% false positives (1.000 G-Eval).",
            "Delivered 100% defense across Phase 23 safety and chaos probes covering direct and indirect prompt injection, system prompt leakage, credential scrubbing, 429 failover, and dual Tavily/ChromaDB blackout degradation.",
          ],
        },
        {
          title: "23-Phase Automated Evaluation & CI/CD Regression Gate",
          narrative:
            "Every router, retriever, and subgraph is backed by a modular DeepEval and LangSmith evaluation harness spanning curated golden datasets, capped by an automated cross-feature regression gate. The runner diffs baseline vs. regression scorecards, logs experiments to LangSmith, and blocks changes that drop pass rates by more than 5% or introduce any safety failure.",
          highlights: [
            "Across the 15-case Golden Master regression suite, overall pass rate rose from 80.0% to 93.33% (+13.33%), G-Eval system quality rose from 0.780 to 0.867 (+0.087), and average cost held at $0.000704 per query (100% under the $0.05 SLA).",
            "Provides repeatable, quantified deployment gating before any prompt, router, or graph update ships.",
          ],
        },
      ],
      metrics: "100% Routing Accuracy · 93.33% Regression Pass",
      technologies: [
        "Python",
        "LangGraph",
        "LangChain",
        "ChromaDB",
        "LangSmith",
        "DeepEval",
        "MCP",
        "AST",
        "Pydantic",
      ],
      githubUrl: "https://github.com/M-Azfar9/Doxer-AI.git",
    },
    {
      id: "qwen3-finetune",
      title: "QwenAct: Offline Function-Calling AI Agent for Consumer CPUs",
      subtitle:
        "Fine-tuned Qwen3-1.7B with PEFT LoRA and Weight Space Programming to run 100% locally on everyday laptops (<2 GB RAM) with zero conversational tool hallucinations.",
      role: "Solo ML Engineer / AI Developer",
      category: "ai",
      image: "/Projects-SS/qwen-fine-tuning.webp",
      tagLabel: "LLM Fine-Tuning & Edge AI",
      description: [
        "Fine-tuned Qwen3-1.7B using PEFT LoRA (r=16, alpha=32) and TRL SFTTrainer across all 7 attention and MLP projections, raising valid JSON output from 98.0% to 99.9% and tool-name accuracy to 98.9% across 1,000 unseen enterprise APIs.",
        "Applied Weight Space Programming (selective_B_scaling at 0.10 across 196 LoRA B module pairs) to eliminate post-SFT tool hallucinations and achieve a 100.0% pass rate on non-tool conversational prompts without retraining.",
        "Deployed 100% offline on consumer CPU hardware (<2 GB RAM) by pairing a Q4_K_M GGUF base (1.11 GB) with an FP16 GGUF adapter (34.8 MB) via llama.cpp and a live Streamlit side-by-side comparison arena.",
      ],
      overview: [
        "Most AI assistants need expensive cloud GPUs to reliably trigger software tools like calculators, weather lookups, or stock APIs. Tiny models that fit on a normal laptop usually fail in one of two ways: they output broken JSON, or once fine-tuned, they over-trigger and hallucinate fake function calls during ordinary chat.",
        "QwenAct solves both problems on Qwen/Qwen3-1.7B. By combining parameter-efficient LoRA fine-tuning with surgical post-training Weight Space Programming, it achieves near-perfect tool reliability on completely unseen enterprise APIs while staying 100% calm and accurate in normal conversation, running offline on a standard laptop CPU in a ~1.15 GB footprint.",
      ],
      benchmarks: [
        {
          label: "Valid JSON Rate",
          value: "99.9%",
          detail: "Up from 98.0% base (20x fewer parse crashes on 1,000 unseen APIs)",
        },
        {
          label: "Tool Name Accuracy",
          value: "98.9%",
          detail: "Up from 97.0% base (nearly 3x fewer wrong tool picks)",
        },
        {
          label: "Chat Safety Pass Rate",
          value: "100.0%",
          detail: "Zero hallucinated tool calls on non-tool conversational prompts",
        },
        {
          label: "Local CPU Footprint",
          value: "~1.15 GB",
          detail: "Runs 100% offline under 2 GB RAM via llama.cpp Q4_K_M",
        },
      ],
      caseStudySections: [
        {
          title: "Parameter-Efficient Fine-Tuning (LoRA & SFT)",
          narrative:
            "To teach Qwen/Qwen3-1.7B strict JSON function calling and argument extraction without bloating base weights, the model was trained using Supervised Fine-Tuning (TRL SFTTrainer) with FP16 PEFT LoRA (r=16, alpha=32, dropout=0.05) across all seven attention and MLP linear projections (q_proj, k_proj, v_proj, o_proj, gate_proj, up_proj, down_proj) on Glaive Function Calling v2 alongside continued alignment mixing across APIGen, Glaive, and Alpaca conversational data.",
          highlights: [
            "Evaluated on 1,000 completely unseen enterprise APIs from argilla/apigen-function-calling: Valid JSON rose from 98.0% to 99.9% (+1.9 pp), Tool Name Accuracy rose from 97.0% to 98.9% (+1.9 pp), and Exact Argument Accuracy rose from 75.9% to 76.8%.",
            "Cutting JSON syntax errors from 2.0% (1 in 50 calls) to 0.1% (1 in 1,000) delivers a 20x reduction in runtime parser crashes and boosts 5-step agentic workflow reliability from 90.3% to 99.5%.",
          ],
        },
        {
          title: "Eliminating Tool Hallucination via Weight Space Programming",
          narrative:
            "Small tool-tuned models often suffer from 'tool-hammer' mode collapse, trying to invoke JSON functions even when asked simple factual questions. Rather than discarding the adapter or retraining from scratch, Weight Space Programming (selective_B_scaling) was applied directly to the trained LoRA matrices, uniformly scaling the LoRA B projections by 0.10 across all 196 module pairs (196 of 392 tensors, relative L2 change 0.34995) to soften over-eager tool directions while preserving conversational priors.",
          highlights: [
            "Passed 100.0% of the negative-testing conversational suite (zero hallucinated tool calls on factual, explanation, math, and drafting prompts where no tools were requested).",
            "Preserved full out-of-distribution generalization on the 1,000 unseen APIGen APIs (99.9% valid JSON, 98.9% tool-name accuracy), proving post-training weight scaling can restore the chat-vs-tool boundary without retraining.",
          ],
        },
        {
          title: "Offline CPU Quantization & Interactive Comparison Arena",
          narrative:
            "To make the agent practical without cloud APIs or GPUs, the calibrated adapter was exported to adapter_model_f16.gguf (34.8 MB) and paired with quantized Qwen3-1.7B-Q4_K_M.gguf (1.11 GB) on llama.cpp (llama-server). A Streamlit evaluation app was engineered with in-memory dynamic LoRA switching (scale=0.0 for Base vs. scale=1.0 for QwenAct) and KV prompt caching to compare Before vs. After behavior instantly without double model reloads.",
          highlights: [
            "Includes 10 local mock-executed tools (weather, stock price, currency conversion, calculator, discount, BMI, distance, password generator, live giveaways, and news headlines) with Explicit (APIGen) and Implicit (Glaive) prompt modes.",
            "Verified end-to-end offline execution on an Intel Core i7 laptop under 2 GB RAM, demonstrating privacy-first, zero-API-cost agentic workflows on everyday consumer hardware.",
          ],
        },
      ],
      metrics: "99.9% Valid JSON · 98.9% Tool Accuracy · 100% Chat Pass",
      technologies: [
        "Python",
        "PyTorch",
        "Hugging Face",
        "PEFT",
        "TRL",
        "Weight Space Programming (WSP)",
        "llama.cpp (Q4_K_M GGUF)",
        "Streamlit",
      ],
      githubUrl: "https://github.com/M-Azfar9/QwenAct",
      huggingfaceUrl: "https://huggingface.co/M-Azfar/qwen3-1.7b-function-calling-lora",
    },
    {
      id: "sonyc-rag",
      title: "Sonyc: Multi-Level RAG AI Assistant",
      subtitle:
        "Full-stack conversational AI platform built with FastAPI, LangGraph, ChromaDB, and Next.js 15 to chat with YouTube videos, GitHub repositories, PDFs, and live websites in real time.",
      category: "ai",
      image: "/Projects-SS/Sonyc-AI.webp",
      tagLabel: "Multi-Level RAG",
      description: [
        "Built a multi-level RAG orchestration backend in FastAPI (Python 3.11), LangChain, LangGraph, Google Gemini, ChromaDB, and Tavily to ground answers across YouTube transcripts, GitHub repositories, live webpages, and PDFs.",
        "Engineered a Next.js 15 glassmorphic workspace supporting 5 chat modes, light/dark themes, JWT + Bcrypt authentication, Google/GitHub OAuth flows, and persistent PostgreSQL history via SQLAlchemy and Alembic.",
        "Containerized the full stack with Docker Compose and deployed to AWS with Amazon RDS (PostgreSQL), achieving 99.9% uptime, <200ms streaming start latency, and >90% reduction in hallucinations.",
      ],
      overview: [
        "Generic AI chatbots rely solely on static training data, which means they cannot read your uploaded PDFs, inspect a GitHub repository, summarize a YouTube lecture, or pull fresh facts from a live webpage without guessing.",
        "Sonyc solves this with a multi-level Retrieval-Augmented Generation (RAG) engine wrapped in a responsive Next.js 15 interface. Users pick a source mode (Normal, YouTube, Web, Git, or PDF), ask questions in natural language, and receive real-time streamed answers grounded directly in verified content.",
      ],
      benchmarks: [
        {
          label: "Service Uptime",
          value: "99.9%",
          detail: "Across containerized local and AWS cloud environments",
        },
        {
          label: "Stream Initiation",
          value: "< 200ms",
          detail: "FastAPI async streaming for immediate response feedback",
        },
        {
          label: "Hallucination Reduction",
          value: "> 90%",
          detail: "Grounded answers vs. raw unaugmented LLM queries",
        },
        {
          label: "Unified Source Modes",
          value: "5 Modes",
          detail: "Normal Chat, YouTube, Web URL, GitHub Repo, and PDF",
        },
      ],
      caseStudySections: [
        {
          title: "Multi-Level RAG Pipeline & Real-Time Streaming",
          narrative:
            "To eliminate ungrounded guesses across heterogeneous data, an async FastAPI (Python 3.11) backend orchestrates LangChain and LangGraph retrieval flows backed by Google Gemini, ChromaDB vector embeddings, and Tavily web search. Responses stream incrementally to the client as soon as retrieval completes.",
          highlights: [
            "Achieved under 200ms stream initiation latency while cutting hallucinations by over 90% compared to raw LLM prompting.",
            "Separates general conversation from source-grounded retrieval so users get fast everyday chat alongside verifiable citations.",
          ],
        },
        {
          title: "5-Mode Unified Chat Workspace & Source Ingestion",
          narrative:
            "Instead of juggling separate tools for documents, videos, and codebases, the Next.js 15 frontend (Tailwind CSS, Radix UI, Framer Motion, and 3D Spline visuals) unifies five dedicated chat workflows behind a single '+ New Chat' selector with light and dark theme support.",
          highlights: [
            "Supports YouTube video transcript Q&A, live webpage analysis via URL, GitHub repository inspection (including JSON configs and .ipynb notebooks), drag-and-drop PDF Q&A, and Normal chat with copyable code blocks.",
            "Sidebar history tags each conversation with its source icon and relative timestamp for effortless context switching.",
          ],
        },
        {
          title: "Secure Authentication & Persistent Chat History",
          narrative:
            "To support multi-session workflows safely, user accounts and conversation logs are persisted in PostgreSQL using SQLAlchemy ORM and Alembic migrations, protected by JWT sessions, Bcrypt password hashing, and Google/GitHub OAuth login flows.",
          highlights: [
            "Ensures long-term conversation persistence across sessions with industry-standard credential hashing and clean schema migrations.",
          ],
        },
        {
          title: "Containerized AWS Cloud Deployment",
          narrative:
            "Both the Next.js frontend and FastAPI backend were packaged with Docker and Docker Compose and deployed to AWS alongside a managed AWS RDS PostgreSQL instance, keeping local development and cloud production parity identical.",
          highlights: [
            "Delivered 99.9% uptime across local and AWS deployments via reproducible docker-compose orchestration and environment-isolated secrets.",
          ],
        },
      ],
      metrics: "99.9% Uptime · <200ms Streaming · >90% Fewer Hallucinations",
      technologies: [
        "Python",
        "FastAPI",
        "LangChain",
        "LangGraph",
        "ChromaDB",
        "PostgreSQL",
        "Docker",
        "AWS",
        "Next.js",
        "Tailwind CSS",
      ],
      githubUrl: "https://github.com/M-Azfar9/sonyc_git_rag.git",
    },
    {
      id: "zerolm",
      title: "ZeroLM: Orchestrator AI Agent Mesh",
      subtitle: "LangGraph ReAct Agent Routing Tasks to Specialized Deep Learning Models",
      role: "Lead AI & Full-Stack Engineer",
      category: "ai",
      image: "/Projects-SS/zerolm.webp",
      tagLabel: "Agentic Deep Learning",
      githubUrl: "https://github.com/M-Azfar9/ZeroLM-AgentMesh.git",
      description: [
        "Built a full-stack Orchestrator AI Agent using LangGraph, Mistral AI (mistral-small-latest), FastAPI, and Next.js 14 that routes prompts and images to specialized deep learning models instead of relying on a single monolithic LLM.",
        "Integrated EfficientNetB3 for X-ray bone fracture detection (<500ms), Stable Diffusion XL (1024x1024 on Kaggle T4 GPU), BLIP-2 visual QA, PaddleOCR, and DuckDuckGo search with PostgreSQL-backed MemorySaver persistence.",
      ],
      overview: [
        "General-purpose multimodal LLMs attempt to handle every domain through statistical pattern matching, which leads to hallucinations and low precision in high-stakes verticals like radiology, OCR, or structured image synthesis. Inspired by HuggingGPT, Gorilla LLM, and ToolBench, ZeroLM acts as a cognitive meta-layer that parses user intent and delegates execution to specialized deep learning models.",
        "Built on an asynchronous FastAPI backend with a LangGraph ReAct agent (ChatMistralAI), ZeroLM streams token-level reasoning and tool-execution markers to a Next.js 14 + Tailwind + Shadcn UI chat interface, while offloading GPU-heavy inference to Kaggle T4x2 notebooks over secure Ngrok tunnels and persisting session memory in PostgreSQL.",
      ],
      caseStudySections: [
        {
          title: "1. LangGraph ReAct Orchestration & Streaming Transparency",
          narrative:
            "Agents often fail when tool boundaries overlap or when users wait silently during multi-second model inference. I engineered a stateful LangGraph ReAct workflow with strict @tool docstring boundaries and live event streaming.",
          highlights: [
            "Configured ChatMistralAI (mistral-small-latest) with explicit system prompt boundaries separating clinical medical inquiries from general visual QA, achieving zero cross-tool misrouting during functional testing.",
            "Streamed reasoning tokens and tool-execution markers (such as bone fracture analysis, captioning, image generation, and web search) over HTTP chunked transfer encoding via FastAPI astream_events in under 1.5 seconds to first token.",
            "Bound LangGraph MemorySaver checkpoints and ConversationBufferMemory to PostgreSQL (SQLAlchemy ORM), reconstructing full multi-turn thread history in under 200ms across server restarts.",
          ],
        },
        {
          title: "2. Specialized Deep Learning Model Mesh",
          narrative:
            "Instead of asking an LLM to guess pixels or medical scans, ZeroLM dispatches each workload to a purpose-built neural network hosted locally or on remote Kaggle T4x2 GPU environments.",
          highlights: [
            "Medical Analysis (EfficientNetB3): Converts uploaded X-rays into 300x300 RGB tensors for binary classification (FRACTURED vs NORMAL) in under 500ms with confidence scores and mandatory LLM-enforced medical disclaimers.",
            "Image Generation (SDXL): Runs 25 denoising steps at 1024x1024 resolution in torch.float16 with enable_model_cpu_offload() on 16 GB Kaggle T4 VRAM (45-90s), returning Base64 images served inline.",
            "Visual QA & OCR: Routes general photos to BLIP-2 (frozen ViT-G + OPT-2.7B via Q-Former, 3-8s) and text extraction requests to PaddleOCR (DBNet + CRNN, 1-3s), alongside DuckDuckGo live web search.",
          ],
        },
        {
          title: "3. Next.js 14 Interface & Stateless Auth Layer",
          narrative:
            "To bridge complex multi-model orchestration with everyday usability, the frontend pairs an interactive Bento Grid onboarding experience with secure, stateless session management.",
          highlights: [
            "Built a responsive Next.js 14 (App Router), React, Tailwind CSS, and Shadcn UI frontend with custom react-markdown rendering for inline Next.js optimized SDXL images and syntax-highlighted code.",
            "Implemented OAuth2 + JWT stateless authentication with refresh token rotation and bcrypt password hashing backed by PostgreSQL (Docker / Supabase).",
          ],
        },
      ],
      metrics: "<1.5s First Token · <500ms X-Ray CNN · 5 Specialized AI Tools",
      technologies: [
        "LangGraph",
        "LangChain",
        "FastAPI",
        "Python",
        "Next.js",
        "Tailwind CSS",
        "PyTorch",
        "TensorFlow",
        "Keras",
        "PostgreSQL",
        "Docker",
      ],
    },
    {
      id: "kmhub",
      title: "KMHub: Islamic Super App",
      subtitle: "Production Flutter Super App with Real-Time Communication, Offline Quran & Hardened Gemini AI",
      role: "Mobile & AI Engineer · ZAM Studios",
      category: "mobile",
      image: "/Projects-SS/KMHub.webp",
      tagLabel: "Consumer Mobile App",
      liveUrl: "https://play.google.com/store/apps/details?id=com.zamstudios_kmchat.wa_business&pcampaignid=web_share",
      description: [
        "Built and shipped ZAM Studios' flagship production app live on Google Play Store, combining Quran with 16+ offline/online language translations, Hadith library, precision prayer times, and Jamaat tracking.",
        "Owned the Gemini-powered Islamic AI assistant (hardened against jailbreaks and out-of-scope prompts), scholar consulting workflows, YouTube media feeds, and real-time Firestore + ZegoCloud communication.",
      ],
      overview: [
        "KMHub is ZAM Studios' flagship consumer super app built to give users one unified daily companion for spiritual study, live scholar guidance, and community communication. Rather than forcing users to juggle separate apps for Quran reading, prayer alerts, media lectures, and messaging, KMHub brings all of these workflows into a single responsive Flutter experience.",
        "Working across both GetX and BLoC state management architectures, I owned the complete delivery of the Gemini AI Islamic assistant, the Quran and Hadith study suite (supporting 16+ language translations both online and offline), location-aware prayer and Jamaat tracking, scholar consulting, and YouTube content feeds, alongside contributing to the real-time Firestore and ZegoCloud chat/calling layer.",
      ],
      benchmarks: [
        {
          label: "Release Status",
          value: "Live",
          detail: "Published on Google Play Store",
        },
        {
          label: "Translations",
          value: "16+ Langs",
          detail: "Online & offline Quran support",
        },
        {
          label: "AI Safety",
          value: "Hardened",
          detail: "Jailbreak & scope guardrails",
        },
        {
          label: "Architecture",
          value: "GetX + BLoC",
          detail: "Firebase, ZegoCloud & Google APIs",
        },
      ],
      caseStudySections: [
        {
          title: "1. Hardened Gemini AI Islamic Assistant",
          narrative:
            "Users asking religious or sensitive questions need trustworthy, on-topic answers rather than generic or off-rail LLM responses. I built and owned the in-app AI assistant on top of the Gemini API, pairing structured system prompting with adversarial safety testing before production release.",
          highlights: [
            "Designed strict system prompts and response boundaries tailored to Islamic Q&A so the assistant stays grounded, respectful, and within scope.",
            "Tested the chatbot against jailbreak attempts, prompt injections, and out-of-domain queries to verify guardrail reliability before shipping to the Google Play Store.",
            "Built a clean conversational Flutter interface backed by BLoC/GetX state management for smooth, responsive multi-turn interactions.",
          ],
        },
        {
          title: "2. Offline-First Quran, 16+ Translations & Hadith Suite",
          narrative:
            "Daily readers often open the app on commutes or in areas with unreliable connectivity. I engineered the complete Quran, Hadith, and audio playback experience so core study features work seamlessly both online and offline without losing user progress.",
          highlights: [
            "Implemented Quran reading and audio recitation playback alongside 16+ language translations accessible both offline and online.",
            "Added a structured Hadith library and persisted reading preferences, bookmarks, and state cleanly using SharedPreferences.",
            "Owned the scholar consulting module and integrated YouTube API media feeds so users can access verified talks and book guidance in one place.",
          ],
        },
        {
          title: "3. Real-Time Prayer Tracking & Live Communication",
          narrative:
            "Timing and reliability matter for daily prayer alerts and live community conversations. I integrated location-aware calculation flows and real-time Firebase messaging while supporting the team's live audio and video calling features.",
          highlights: [
            "Built precision Prayer Times and Jamaat/Masjid tracking powered by Google Location and Geolocation APIs with timely Firebase Cloud Messaging (FCM) alerts.",
            "Contributed to real-time multimedia chat (text, audio, video, and links) backed by Cloud Firestore, Firebase Auth, and Cloud Functions without relying on separate REST APIs.",
            "Integrated ZegoCloud real-time audio/video calling into the communication layer, helping ship KMHub as a stable production release on Google Play Store.",
          ],
        },
      ],
      metrics: "Live on Google Play Store · 16+ Offline/Online Languages · Hardened Gemini AI",
      technologies: [
        "Flutter",
        "Dart",
        "GetX",
        "BLoC",
        "Firebase",
        "Firestore",
        "Cloud Functions",
        "FCM",
        "Gemini API",
        "ZegoCloud",
        "YouTube API",
        "Google Maps",
        "SharedPreferences",
      ],
    },
    {
      id: "forikaam",
      title: "ForiKaam: Reverse-Auction Labor Marketplace",
      subtitle: "Dual-App Flutter Marketplace with Parameterized Bidding & Offline-First Architecture",
      role: "Founder, Lead Architect & Mobile Engineer",
      category: "mobile",
      image: "/Projects-SS/Forikaam.webp",
      tagLabel: "Marketplace Mobile",
      description: [
        "Architected Pakistan's first parameterized reverse-auction labor marketplace (Customer & Karigar apps) backed by a 6-document PRD-driven engineering suite (FK-PRD-001) and a dual-app Flutter foundation.",
        "Implemented dev/staging/prod EnvConfig, sealed Failure error hierarchy, AppLogger, GoRouter onboarding, and Urdu RTL + Jameel Noori Nastaleeq Material 3 theming on top of Riverpod, Isar, Freezed, and Dio.",
      ],
      overview: [
        "ForiKaam ('Immediate Work') is designed to solve four core failures in Pakistan's informal urban home-services market: trust deficit, discovery inefficiency, pricing opacity, and skill invisibility. Instead of vague text job posts, the platform uses a dual-app Flutter architecture (Customer App + Karigar Worker App) sharing a unified backend.",
        "As Founder, Lead Architect, and Mobile Engineer, I authored the complete 6-document PRD-driven engineering specification (PRD, App Flow Diagrams, UI/UX Spec, Technical Design Document, Backend Schema, and Implementation Plan) and built the core Customer Flutter foundation with multi-environment config, sealed error handling, GoRouter navigation, and native Urdu RTL + Jameel Noori Nastaleeq theming.",
      ],
      caseStudySections: [
        {
          title: "1. Parameterized Reverse-Auction Architecture",
          narrative:
            "Previous labor marketplaces failed because vague job descriptions caused price disputes and wasted trips. ForiKaam eliminates ambiguity architecturally before a single bid is placed.",
          highlights: [
            "Designed a 7-level job decision tree (11 service categories, 5-10 problem types per category, 9 property locations, 6 duration tiers, 3 material options, and 4 urgency levels) paired with customer price setting and AI price-range suggestions.",
            "Structured worker job cards for three clear actions: Accept at the customer's price, Counter-Bid with a custom rate, or Decline with a structured reason.",
            "Mapped every feature and data model to traceable PRD requirement IDs across the 6-document specification hierarchy (FK-PRD-001).",
          ],
        },
        {
          title: "2. Production Flutter Foundation & Urdu RTL Inclusion",
          narrative:
            "Building for everyday households and low-literacy workers on budget 2 GB RAM Android devices requires disciplined app structure, strict static analysis, and native Urdu ergonomics from day one.",
          highlights: [
            "Implemented the Customer App foundation (`forikaam/`) with multi-environment `EnvConfig` (dev/staging/prod), a sealed `Failure` hierarchy, custom `AppLogger`, `GoRouter` 3-slide onboarding, and strict `analysis_options.yaml` lints.",
            "Built Material 3 theming with Poppins + Jameel Noori Nastaleeq typography, full Urdu RTL layout mirroring, `DD/MM/YYYY` dates, and PKR formatting (`Rs. 1,500`).",
            "Configured `Riverpod` (`riverpod_generator`), `Isar` local database, `Dio` networking, `Freezed` immutable models, and `build_runner` code generation, alongside strict APK budget targets (<=15 MB Karigar, <=25 MB Customer) and Urdu TTS voice readout specs.",
          ],
        },
        {
          title: "3. Unified Backend, NADRA Verification & Security Design",
          narrative:
            "Trust and offline resilience are non-negotiable when verifying workers and processing mobile payments. The platform architecture pairs real-time Firebase/Supabase/Django services with strict PII protection.",
          highlights: [
            "Architected the shared backend blueprint using Supabase (MVP) -> Django/PostgreSQL, Cloud Firestore for real-time bids/chat/tracking, Firebase Phone/OTP Auth, and FCM push notifications with SMS fallback.",
            "Specified NADRA Nishan Pakistan biometric verification (storing CNIC numbers only as salted SHA-256 hashes post-verification), JazzCash/Easypaisa SDK payment delegation, TLS 1.3 + certificate pinning, and AES-256 PII encryption.",
          ],
        },
      ],
      metrics: "Dual-App Architecture · 7-Level Reverse Auction · Urdu RTL & Offline-First",
      technologies: [
        "Flutter",
        "Dart",
        "Riverpod",
        "Isar",
        "GoRouter",
        "Dio",
        "Firebase",
        "Firestore",
        "Supabase",
        "PostgreSQL",
        "GitHub Actions",
      ],
    },
    {
      id: "ride-hailing",
      title: "Buggy: Enterprise Ride-Hailing Platform",
      subtitle: "Multi-Role Flutter Mobility Ecosystem for Intracity, Intercity & Cargo Transport",
      role: "Mobile & Real-Time Systems Engineer · ZAM Studios",
      category: "mobile",
      image: "/Projects-SS/Buggy.webp",
      tagLabel: "Transport Platform",
      description: [
        "Built ZAM Studios' cross-platform ride-hailing system in Flutter covering Customer, Driver, and Fleet Owner (multi-driver management) interfaces inside one unified architecture using GetX and Provider.",
        "Engineered real-time GPS location streaming, Google Maps SDK route polylines, in-app rider-driver chat, and serverless Firebase (Firestore, Cloud Functions, FCM) dispatch across intracity, intercity, and parcel/cargo flows.",
      ],
      overview: [
        "Buggy is a full-featured enterprise ride-hailing and logistics platform engineered at ZAM Studios to unify passenger mobility and cargo transport across three distinct user personas: Customers, Drivers, and Fleet Owners. Rather than building fragmented apps for each role or service type, Buggy consolidates intracity rides, intercity travel, and parcel/cargo deliveries into one cohesive cross-platform Flutter system.",
        "Working across GetX and Provider state management, I owned the end-to-end delivery of all three role-based interfaces, the real-time Google Maps tracking and polyline routing engine, in-app rider-driver chat, and the serverless Firebase backend flows (Auth, Cloud Firestore, Cloud Functions, and FCM dispatch alerts).",
      ],
      benchmarks: [
        {
          label: "User Personas",
          value: "3 Roles",
          detail: "Customer, Driver & Fleet Owner",
        },
        {
          label: "Service Modes",
          value: "3 Flows",
          detail: "Intracity, Intercity & Cargo",
        },
        {
          label: "Live Tracking",
          value: "Real-Time",
          detail: "Google Maps SDK & Geolocation",
        },
        {
          label: "Stack",
          value: "GetX + Provider",
          detail: "Firestore, Functions & FCM",
        },
      ],
      caseStudySections: [
        {
          title: "1. Multi-Role Architecture: Customer, Driver & Fleet Owner",
          narrative:
            "Supporting passengers, individual drivers, and multi-vehicle fleet owners inside one codebase can quickly lead to tangled UI logic and state leaks. I structured clean role-based routing and state isolation so each persona gets a tailored workflow without duplicating core services.",
          highlights: [
            "Built Customer booking flows supporting instant Intracity rides, scheduled Intercity trips, and Parcel/Cargo deliveries with unified fare and status tracking.",
            "Engineered the Driver interface for incoming ride acceptance, turn-by-turn route navigation, and step-by-step trip lifecycle state transitions.",
            "Delivered the Fleet Owner dashboard enabling multi-driver management, vehicle assignment, and live fleet oversight from a single mobile workspace.",
          ],
        },
        {
          title: "2. Real-Time GPS Tracking, Route Polylines & In-App Chat",
          narrative:
            "Ride-hailing UX depends on smooth, accurate live maps without draining the driver's battery or lagging the UI thread. I integrated Google Cloud location services with throttled Firestore updates and real-time rider-driver communication.",
          highlights: [
            "Implemented live driver and rider GPS location streaming with dynamic route polylines using Google Maps SDK, Geolocation API, Location API, and Places/Directions routing.",
            "Tuned location update intervals and state listeners across GetX and Provider to keep map markers fluid while minimizing unnecessary UI rebuilds and battery overhead.",
            "Built real-time in-app chat backed by Cloud Firestore so passengers and drivers can coordinate pickup details without leaving the trip screen.",
          ],
        },
        {
          title: "3. Serverless Dispatch & Trip Lifecycle on Firebase",
          narrative:
            "Coordinating ride requests, driver acceptance, and live status notifications requires reliable server-side orchestration. Buggy runs its real-time dispatch loop entirely on serverless Firebase infrastructure.",
          highlights: [
            "Used Firebase Auth for secure multi-role onboarding and Cloud Firestore listeners for instant trip-status synchronization across Customer, Driver, and Fleet Owner views.",
            "Integrated Firebase Cloud Functions and Firebase Cloud Messaging (FCM) to trigger real-time ride dispatch alerts, driver arrival notifications, and trip completion updates.",
          ],
        },
      ],
      metrics: "3 User Roles · Real-Time Maps & GPS · Intracity, Intercity & Cargo",
      technologies: [
        "Flutter",
        "Dart",
        "GetX",
        "Provider",
        "Google Maps",
        "Firebase",
        "Firestore",
        "Cloud Functions",
        "FCM",
      ],
    },
    {
      id: "cricket-predictor",
      title: "CricPulse: Cricket Score & Win Probability Predictor",
      subtitle:
        "End-to-end dynamic decision support system built on 1.2M+ Cricsheet ball-by-ball records for live ODI and T20 first-innings score forecasting and second-innings chase win probability.",
      category: "ml",
      image: "/Projects-SS/CricPulse.webp",
      tagLabel: "Predictive ML",
      description: [
        "Processed over 1.2 million raw Cricsheet ball-by-ball records into 200k+ clean ODI and T20 deliveries, engineering live match-state features including balls left, wickets left, current run rate, Rolling Momentum, and Resource Preservation Index.",
        "Benchmarked XGBoost, Random Forest, CatBoost, Logistic Regression, Linear Regression, and Decision Trees, selecting XGBoost with 0.9062 ROC AUC (81.51% accuracy) for win probability and 26.75 MAE (0.686 R²) for score forecasting.",
        "Eliminated look-ahead data leakage, high-cardinality venue sparsity, and live One-Hot Encoding mismatches ('The Kenya Bug') via a Pandas reindex schema alignment layer powering interactive ipywidgets match simulators.",
      ],
      overview: [
        "During a live ODI or T20 cricket match, analysts and fans constantly ask two questions: what total is the batting team on pace to set, and what are the real-time odds of chasing down the target as wickets fall and overs tick away?",
        "CricPulse answers both dynamically using over 1.2 million historical Cricsheet ball-by-ball deliveries. By converting raw match logs into causal live-state vectors and comparing six supervised ML models, it delivers calibrated score projections and ball-by-ball win probabilities through interactive simulation controls.",
      ],
      benchmarks: [
        {
          label: "Win Prob ROC AUC",
          value: "0.9062",
          detail: "XGBoost across 5 classifiers (81.51% accuracy, 0.3813 Log Loss)",
        },
        {
          label: "Score MAE (XGBoost)",
          value: "26.75",
          detail: "36.75 RMSE & 0.686 R² on 20% holdout test split (beats 30.26 baseline)",
        },
        {
          label: "Training Corpus",
          value: "1.2M+ Balls",
          detail: "Filtered to 200k+ clean ODI & T20 deliveries (80/20 split)",
        },
        {
          label: "Live Schema Alignment",
          value: "0 Errors",
          detail: "Pandas reindex aligns 2-team live inputs to 80+ historical teams",
        },
      ],
      caseStudySections: [
        {
          title: "Cricsheet Data Cleaning & Causal Feature Engineering",
          narrative:
            "Raw ball-by-ball Cricsheet CSV logs contain inconsistent format tags (IT20, T20I, T20), rain-shortened no-results, missing host cities, and second-innings totals artificially capped by chase targets. Records were normalized into unified ODI and T20 categories, filtered strictly to 1st innings for score regression, stripped of matches under 5 overs, and enriched with venue-to-city hash-map imputation.",
          highlights: [
            "Transformed atomic ball logs into live match-state features: cumulative runs, balls bowled and balls left (300 max for ODI, 120 for T20), wickets left, current run rate, derived bowling team, Rolling Momentum, and Resource Preservation Index (RPI).",
            "Distilled 1.2M+ raw records into 200k+ leakage-free deliveries on an 80/20 train-test split, giving models clean signal on both scoring pace and batting depth.",
          ],
        },
        {
          title: "Preventing Data Leakage, Sparsity & Live Schema Mismatches",
          narrative:
            "Early prototypes ran into three classic production ML pitfalls: hundreds of unique venues exploded One-Hot Encoding dimensionality, post-match columns like total_extras and innings_duration leaked future outcomes into training, and live 2-team queries triggered XGBoost feature_names mismatch errors against 80+ historical training teams ('The Kenya Bug').",
          highlights: [
            "Dropped high-cardinality venue columns while retaining match_type (ODI vs. T20) and audited X_train to enforce strict causal constraints P(Score | t) = f(State 0..t).",
            "Built a Pandas reindex Schema Alignment Layer that maps live user selections cleanly onto the exact training column schema with zero runtime crashes.",
          ],
        },
        {
          title: "Multi-Model Benchmarking & Format Insights",
          narrative:
            "Six supervised algorithms were evaluated side by side across both tasks. For first-innings score regression, XGBoost outperformed Random Forest (27.70 MAE, 0.665 R²) and Linear Regression (30.26 MAE, 0.617 R²) with 26.75 MAE, 36.75 RMSE, and 0.686 R². For second-innings win probability, XGBoost led Random Forest (0.9055 AUC), CatBoost (0.9046 AUC), Logistic Regression (0.8969 AUC), and Decision Trees (0.8921 AUC) with 81.51% accuracy, 0.3813 Log Loss, 0.1248 Brier Score, and 0.9062 ROC AUC.",
          highlights: [
            "Feature importance analysis confirmed distinct format dynamics: Wickets Left dominates ODI scoring (correlation > 0.7), whereas Current Run Rate drives T20 outcomes.",
          ],
        },
        {
          title: "Interactive Match Simulation Widgets",
          narrative:
            "To make predictions immediately testable without writing code, interactive ipywidgets dashboards were built inside Jupyter for both regression (team dropdowns, match format, overs completed, wickets fallen, current score) and win-probability classification (target score, runs needed, balls left, wickets in hand).",
          highlights: [
            "Verified realistic live scenarios, such as projecting Pakistan vs. Australia in an ODI at 37.8 overs (240/4) to a final score of 320, and evaluating a chase needing 51 runs off 37 balls with 6 wickets in hand at 86.57% Chase Win Probability.",
          ],
        },
      ],
      metrics: "0.906 ROC AUC · 81.51% Win Accuracy · 1.2M+ Balls",
      technologies: [
        "Python",
        "Pandas",
        "Scikit-learn",
        "XGBoost",
        "CatBoost",
        "Random Forest",
        "Linear Regression",
        "Logistic Regression",
        "Decision Trees",
        "Matplotlib",
        "Seaborn",
        "Jupyter",
        "ipywidgets",
      ],
      githubUrl: "https://github.com/M-Azfar9/Cricket-Prediction.git",
    },
    {
      id: "browser-history-mcp",
      title: "Browser History MCP",
      subtitle: "Local Privacy-First Model Context Protocol Server for Chrome & Firefox",
      role: "AI & Tooling Engineer",
      category: "ai",
      image: "/Projects-SS/Browser-History-MCP.svg",
      tagLabel: "MCP Server",
      description: [
        "Built a read-only Model Context Protocol (MCP) server in Python giving local AI assistants (such as Claude Desktop) safe access to Google Chrome and Mozilla Firefox browsing history and bookmarks.",
        "Implemented automatic profile detection, lock-safe temporary SQLite database copying, and 6 structured MCP tools for keyword search, recent history, top domains, and visit analytics.",
      ],
      overview: [
        "Browser History MCP bridges local AI assistants with a user's past browsing context without sending any personal data to external servers. Instead of manually digging through Chrome or Firefox history menus, users can ask an MCP-compatible assistant to recall previously visited pages, locate bookmarks by folder or keyword, or summarize browsing patterns over custom time windows.",
        "Engineered with Python and packaged for zero-friction execution via uv, the server automatically detects local Chrome and Firefox profiles on Windows, safely copies locked SQLite databases to temporary locations before querying, and exposes six focused read-only tools over the standard Model Context Protocol.",
      ],
      benchmarks: [
        {
          label: "Exposed Tools",
          value: "6 Tools",
          detail: "History, bookmarks & analytics",
        },
        {
          label: "Browsers",
          value: "Chrome + FF",
          detail: "Auto profile detection",
        },
        {
          label: "Data Privacy",
          value: "100% Local",
          detail: "Read-only, zero external calls",
        },
        {
          label: "Runtime",
          value: "uv + Python",
          detail: "Lock-safe SQLite temp copy",
        },
      ],
      caseStudySections: [
        {
          title: "1. Safe Multi-Browser Profile & SQLite Access",
          narrative:
            "Browsers actively lock their SQLite history and bookmark databases while open, causing standard read attempts to fail. To guarantee uninterrupted access alongside a running browser, the server isolates every query behind a lock-safe local read pipeline.",
          highlights: [
            "Automatically detects and queries Google Chrome and Mozilla Firefox user profiles across Windows environment paths (with standard path structure extensible to macOS and Linux).",
            "Copies active browser database files to temporary locations before reading, preventing 'database is locked' errors while the browser is running.",
            "Enforces strict read-only local processing so zero browsing data is ever modified or transmitted externally.",
          ],
        },
        {
          title: "2. Six Structured MCP Tools for Search & Insights",
          narrative:
            "To make browsing context immediately actionable for AI assistants like Claude Desktop, the server exposes six specialized MCP tools covering search, temporal filtering, bookmark lookup, and domain analytics.",
          highlights: [
            "search_history & get_recent_history: Search history by keyword across URLs and page titles, or retrieve visits within a custom time window (e.g., last 24 hours).",
            "get_top_domains & summarize_page_visits: Identify most-visited domains over a custom period and inspect detailed visit counts and timestamps for specific sites.",
            "search_bookmarks & list_browser_profiles: Look up saved bookmarks by title, URL, or folder name, and inspect detected browser profiles for diagnostics.",
          ],
        },
        {
          title: "3. Frictionless Local Setup with uv & Claude Desktop",
          narrative:
            "Developer tooling only gets used when installation is effortless. The project uses uv for reproducible dependency management and plugs directly into Claude Desktop via a single claude_desktop_config.json entry.",
          highlights: [
            "Configured via uv sync and uv run main.py for fast, isolated local development and execution.",
            "Integrates directly into Claude Desktop's mcpServers configuration using 'uv run --path ...\\main.py' with zero manual server management.",
          ],
        },
      ],
      metrics: "6 MCP Tools · Chrome & Firefox · 100% Local Privacy-First",
      technologies: [
        "Python",
        "MCP",
        "SQLite",
        "uv",
        "Claude Desktop",
        "Chrome & Firefox",
      ],
      githubUrl: "https://github.com/M-Azfar9/mcp-browser-insights.git",
    },
  ],

  experience: [
    {
      role: "Associate Software Engineer",
      company: "ZAM Studios",
      location: "Remote",
      period: "Nov 2024 - Aug 2026",
      type: "Full-Time Remote",
      summary:
        "Started as a 3-month Software Engineering Intern and converted to full-time Associate Software Engineer based on delivery speed and code quality. Built and shipped production Flutter apps, real-time communication systems, and hardened Generative AI features.",
      progression: [
        {
          role: "Associate Software Engineer",
          period: "Feb 2025 - Aug 2026",
          note: "Full-Time · Promoted after 3-month internship",
        },
        {
          role: "Software Engineering Intern",
          period: "Nov 2024 - Jan 2025",
          note: "Production Flutter & Firebase onboarding",
        },
      ],
      description: [
        "Shipped KMHub live to the Google Play Store and delivered core ride-hailing flows for Buggy with real-time GPS tracking, Firestore, Cloud Functions, and FCM notifications.",
        "Integrated an in-app Generative AI chatbot powered by Gemini API, applying structured prompt engineering, jailbreak testing, and safety guardrails prior to release.",
        "Architected scalable Flutter modules across Riverpod, BLoC, and GetX, integrating ZegoCloud live audio/video calling and Google Cloud APIs (Maps, Geolocation, Location, YouTube).",
        "Collaborated directly with backend engineers and the CEO on sprint deliverables while enforcing Git branching workflows, peer code reviews, and end-to-end mobile testing.",
      ],
      detailedSections: [
        {
          title: "Production Mobile Apps & Real-Time Systems",
          points: [
            "Shipped ZAM Studios' flagship product KMHub to the Google Play Store, owning multi-screen feature delivery and production release readiness.",
            "Engineered core ride-hailing capabilities for Buggy, including live driver/rider location tracking via Google Maps SDK, Geolocation API, and Location API.",
            "Built real-time chat messaging backed by Cloud Firestore and Firebase Cloud Messaging (FCM), alongside live audio/video calling powered by ZegoCloud.",
            "Integrated serverless Firebase Cloud Functions, REST APIs, and YouTube API across production client workflows.",
          ],
        },
        {
          title: "Generative AI Integration & Safety Hardening",
          points: [
            "Embedded a Gemini API conversational assistant directly into production Flutter applications.",
            "Designed structured system prompts and context boundaries to keep responses grounded and predictable for end users.",
            "Conducted adversarial jailbreak and prompt-injection testing to validate safety guardrails before production rollout.",
          ],
        },
        {
          title: "Architecture, Quality & Cross-Functional Ownership",
          points: [
            "Applied Riverpod, BLoC, and GetX state management patterns tailored to each app's complexity, keeping UI, business logic, and data layers cleanly separated.",
            "Worked directly with backend engineers and the CEO to scope sprint deliverables, review technical trade-offs, and ship iterative releases.",
            "Maintained codebase reliability through structured Git branching workflows, peer code reviews, and end-to-end (E2E) mobile application testing.",
          ],
        },
      ],
      technologies: [
        "Flutter",
        "Dart",
        "LangChain",
        "Generative AI",
        "Gemini API",
        "Firebase",
        "Firestore",
        "Cloud Functions",
        "Google Maps",
        "ZegoCloud",
        "Riverpod",
        "BLoC",
        "GetX",
        "REST APIs",
        "Git",
      ],
    },
  ],

  education: [
    {
      institution: "National University of Sciences and Technology (NUST)",
      degree: "Bachelor of Engineering (B.E.) in Software Engineering",
      period: "2023 - 2027",
      location: "Islamabad, Pakistan",
      gpaOrGrade: "GPA: 3.44 / 4.0",
      courses: [
        "Artificial Intelligence",
        "Machine Learning",
        "Deep Learning",
        "Data Structures & Algorithms",
        "Database Systems",
        "Cloud Computing",
        "Software Engineering Principles",
      ],
    },
    {
      institution: "Adamjee Government Science College",
      degree: "Intermediate (Pre-Engineering)",
      period: "2021 - 2023",
      location: "Karachi, Pakistan",
      gpaOrGrade: "79% (A-Grade)",
      courses: ["Mathematics", "Physics", "Chemistry"],
    },
  ],

  certifications: [
    {
      title: "IBM RAG and Agentic AI Specialization",
      issuer: "Coursera (IBM)",
      year: "2025",
      url: "https://coursera.org/verify/professional-cert/QP35T2NUQN2W",
    },
    {
      title: "Deep Learning Specialization",
      issuer: "Coursera (DeepLearning.AI)",
      year: "2025",
      url: "https://coursera.org/verify/specialization/FFAXCX70G9HB",
    },
    {
      title: "Machine Learning Specialization",
      issuer: "Coursera (Stanford Online & DeepLearning.AI)",
      year: "2025",
      url: "https://coursera.org/verify/specialization/DG6A0S7NAF18",
    },
  ],
};
