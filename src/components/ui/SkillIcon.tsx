import React from "react";

interface SkillIconProps {
  name: string;
  size?: "md" | "sm";
}

export function SkillIcon({ name, size = "md" }: SkillIconProps) {
  const normalized = name.toLowerCase().trim();
  const isSmall = size === "sm";
  const boxClasses = isSmall
    ? "w-7 h-7 rounded-full"
    : "w-12 h-12 sm:w-14 sm:h-14 rounded-2xl";
  const textClasses = isSmall
    ? "text-[9px] tracking-tight"
    : "text-sm sm:text-base tracking-wider";

  // Official local logo image mapping from public/icons/tech/
  const officialLogoMap: Record<string, string> = {
    // Agents & LLMs
    "gemini api": "/icons/tech/gemini.svg",
    gemini: "/icons/tech/gemini.svg",
    langchain: "/icons/tech/langchain.svg",
    langgraph: "/icons/tech/langgraph.svg",
    mcp: "/icons/tech/mcp.png",
    "model context protocol (mcp)": "/icons/tech/mcp.png",
    "model context protocol": "/icons/tech/mcp.png",
    "sandboxed mcp tools": "/icons/tech/mcp.png",
    "hugging face": "/icons/tech/huggingface.svg",

    // Deep Learning & ML
    pytorch: "/icons/tech/pytorch.svg",
    tensorflow: "/icons/tech/tensorflow.svg",
    keras: "/icons/tech/keras.svg",
    "scikit-learn": "/icons/tech/sklearn.svg",

    // Mobile
    flutter: "/icons/tech/flutter.svg",
    dart: "/icons/tech/dart.svg",
    firebase: "/icons/tech/firebase.svg",
    "google maps sdk": "/icons/tech/googlemaps.svg",
    "google maps": "/icons/tech/googlemaps.svg",

    // Backend, Cloud & Infra
    python: "/icons/tech/python.svg",
    fastapi: "/icons/tech/fastapi.svg",
    postgresql: "/icons/tech/postgres.svg",
    mongodb: "/icons/tech/mongodb.svg",
    supabase: "/icons/tech/supabase.svg",
    docker: "/icons/tech/docker.svg",
    aws: "/icons/tech/aws.svg",
    "aws (ec2)": "/icons/tech/aws.svg",
    git: "/icons/tech/git.svg",
    linux: "/icons/tech/linux.svg",

    // Eval & Observability
    langsmith: "/icons/tech/langsmith.png",
    deepeval: "/icons/tech/deepeval.png",
    "github actions": "/icons/tech/githubactions.svg",
    vercel: "/icons/tech/vercel.svg",

    // Vector DBs & ML
    qdrant: "/icons/tech/qdrant.svg",
  };

  // Check if official logo URL exists for this skill
  let officialUrl: string | undefined = officialLogoMap[normalized];

  if (!officialUrl) {
    const matchKey = Object.keys(officialLogoMap).find((k) => normalized.includes(k));
    if (matchKey) {
      officialUrl = officialLogoMap[matchKey];
    }
  }

  // Official logo: Fill the complete card edge-to-edge
  if (officialUrl) {
    const isTransparentSvg =
      officialUrl.endsWith(".svg") &&
      (normalized.includes("gemini") ||
        normalized.includes("langgraph") ||
        normalized.includes("langchain") ||
        normalized.includes("keras") ||
        normalized.includes("qdrant") ||
        normalized.includes("google maps") ||
        normalized.includes("hugging face"));

    if (isTransparentSvg) {
      return (
        <div
          className={`${boxClasses} flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105 shrink-0 bg-white border border-slate-200/90 overflow-hidden ${isSmall ? "p-1" : "p-2.5"}`}
        >
          <img
            src={officialUrl}
            alt={name}
            className="w-full h-full object-contain"
            loading="eager"
          />
        </div>
      );
    }

    return (
      <div
        className={`${boxClasses} flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105 shrink-0 overflow-hidden bg-slate-900`}
      >
        <img
          src={officialUrl}
          alt={name}
          className={`w-full h-full object-cover ${isSmall ? "rounded-full" : "rounded-2xl"}`}
          loading="eager"
        />
      </div>
    );
  }

  // Deltha Font Monogram & Gradient Palette Mapping
  const getDelthaConfig = (raw: string): { monogram: string; gradient: string; text: string } => {
    const s = raw.toLowerCase().trim();

    if (s.includes("rag")) return { monogram: "RAG", gradient: "linear-gradient(135deg, #4338CA, #6366F1)", text: "#FFFFFF" };
    if (s.includes("swarm") || s.includes("mas")) return { monogram: "MAS", gradient: "linear-gradient(135deg, #047857, #10B981)", text: "#FFFFFF" };
    if (s.includes("tool calling") || s.includes("routing")) return { monogram: "TC", gradient: "linear-gradient(135deg, #D97706, #F59E0B)", text: "#FFFFFF" };
    if (s.includes("hitl") || s.includes("human-in-the-loop")) return { monogram: "HITL", gradient: "linear-gradient(135deg, #BE123C, #F43F5E)", text: "#FFFFFF" };
    if (s.includes("guardrail") || s.includes("prompt injection")) return { monogram: "GR", gradient: "linear-gradient(135deg, #0F172A, #334155)", text: "#FFFFFF" };
    if (s.includes("checkpoint") || s.includes("state")) return { monogram: "CP", gradient: "linear-gradient(135deg, #6D28D9, #8B5CF6)", text: "#FFFFFF" };
    if (s.includes("qlora")) return { monogram: "QLR", gradient: "linear-gradient(135deg, #0E7490, #06B6D4)", text: "#FFFFFF" };
    if (s.includes("lora") || s.includes("peft")) return { monogram: "LoRA", gradient: "linear-gradient(135deg, #0F766E, #14B8A6)", text: "#FFFFFF" };
    if (s.includes("weight space") || s.includes("wsp")) return { monogram: "WSP", gradient: "linear-gradient(135deg, #4F46E5, #7C3AED)", text: "#FFFFFF" };
    if (s.includes("llama.cpp") || s.includes("gguf")) return { monogram: "GGUF", gradient: "linear-gradient(135deg, #1E293B, #475569)", text: "#FFFFFF" };
    if (s.includes("streamlit")) return { monogram: "ST", gradient: "linear-gradient(135deg, #E11D48, #FB7185)", text: "#FFFFFF" };
    if (s.includes("sft") || s.includes("supervised fine-tuning")) return { monogram: "SFT", gradient: "linear-gradient(135deg, #0369A1, #38BDF8)", text: "#FFFFFF" };
    if (s.includes("trl")) return { monogram: "TRL", gradient: "linear-gradient(135deg, #1D4ED8, #3B82F6)", text: "#FFFFFF" };
    if (s.includes("quantization")) return { monogram: "Q4", gradient: "linear-gradient(135deg, #A21CAF, #D946EF)", text: "#FFFFFF" };
    if (s.includes("transfer learning")) return { monogram: "TL", gradient: "linear-gradient(135deg, #15803D, #22C55E)", text: "#FFFFFF" };
    if (s.includes("riverpod")) return { monogram: "RP", gradient: "linear-gradient(135deg, #0284C7, #38BDF8)", text: "#FFFFFF" };
    if (s.includes("isar")) return { monogram: "ISR", gradient: "linear-gradient(135deg, #1E40AF, #3B82F6)", text: "#FFFFFF" };
    if (s.includes("postgis")) return { monogram: "GIS", gradient: "linear-gradient(135deg, #365314, #65A30D)", text: "#FFFFFF" };
    if (s.includes("clean architecture")) return { monogram: "CA", gradient: "linear-gradient(135deg, #334155, #64748B)", text: "#FFFFFF" };
    if (s.includes("rest api") || s === "rest") return { monogram: "API", gradient: "linear-gradient(135deg, #C2410C, #F97316)", text: "#FFFFFF" };
    if (s.includes("faiss")) return { monogram: "FS", gradient: "linear-gradient(135deg, #1E3A8A, #2563EB)", text: "#FFFFFF" };
    if (s.includes("qdrant")) return { monogram: "QD", gradient: "linear-gradient(135deg, #9F1239, #E11D48)", text: "#FFFFFF" };
    if (s.includes("chromadb") || s.includes("chroma")) return { monogram: "CR", gradient: "linear-gradient(135deg, #581C87, #9333EA)", text: "#FFFFFF" };
    if (s.includes("bge")) return { monogram: "BGE", gradient: "linear-gradient(135deg, #0891B2, #22D3EE)", text: "#FFFFFF" };
    if (s.includes("hybrid search") || s.includes("rerank")) return { monogram: "HS", gradient: "linear-gradient(135deg, #5B21B6, #7C3AED)", text: "#FFFFFF" };
    if (s.includes("regression testing")) return { monogram: "RT", gradient: "linear-gradient(135deg, #3730A3, #4F46E5)", text: "#FFFFFF" };
    if (s.includes("ci/cd") || s.includes("pipeline")) return { monogram: "CI", gradient: "linear-gradient(135deg, #78350F, #D97706)", text: "#FFFFFF" };
    if (s.includes("judge")) return { monogram: "LLM", gradient: "linear-gradient(135deg, #991B1B, #EF4444)", text: "#FFFFFF" };
    if (s === "ast") return { monogram: "AST", gradient: "linear-gradient(135deg, #0F766E, #2DD4BF)", text: "#FFFFFF" };
    if (s.includes("pydantic")) return { monogram: "PYD", gradient: "linear-gradient(135deg, #BE123C, #FB7185)", text: "#FFFFFF" };
    if (s.includes("next.js") || s === "nextjs") return { monogram: "NJS", gradient: "linear-gradient(135deg, #090D16, #334155)", text: "#FFFFFF" };
    if (s.includes("tailwind")) return { monogram: "TW", gradient: "linear-gradient(135deg, #0284C7, #38BDF8)", text: "#FFFFFF" };
    if (s === "pandas") return { monogram: "PD", gradient: "linear-gradient(135deg, #1E1B4B, #4338CA)", text: "#FFFFFF" };
    if (s.includes("jupyter")) return { monogram: "JUP", gradient: "linear-gradient(135deg, #EA580C, #F97316)", text: "#FFFFFF" };
    if (s.includes("matplotlib")) return { monogram: "PLT", gradient: "linear-gradient(135deg, #0369A1, #0EA5E9)", text: "#FFFFFF" };
    if (s.includes("seaborn")) return { monogram: "SNS", gradient: "linear-gradient(135deg, #0F766E, #14B8A6)", text: "#FFFFFF" };
    if (s.includes("ipywidgets")) return { monogram: "IPY", gradient: "linear-gradient(135deg, #D97706, #F59E0B)", text: "#FFFFFF" };

    // Machine Learning Algorithms
    if (s.includes("linear regression")) return { monogram: "LR", gradient: "linear-gradient(135deg, #2563EB, #06B6D4)", text: "#FFFFFF" };
    if (s.includes("logistic regression")) return { monogram: "LOG", gradient: "linear-gradient(135deg, #4F46E5, #7C3AED)", text: "#FFFFFF" };
    if (s.includes("decision tree")) return { monogram: "DT", gradient: "linear-gradient(135deg, #059669, #10B981)", text: "#FFFFFF" };
    if (s.includes("svm") || s.includes("support vector")) return { monogram: "SVM", gradient: "linear-gradient(135deg, #DC2626, #F97316)", text: "#FFFFFF" };
    if (s.includes("k-nn") || s.includes("nearest neighbor")) return { monogram: "kNN", gradient: "linear-gradient(135deg, #0284C7, #3B82F6)", text: "#FFFFFF" };
    if (s.includes("naive bayes")) return { monogram: "NB", gradient: "linear-gradient(135deg, #7C3AED, #EC4899)", text: "#FFFFFF" };
    if (s.includes("voting")) return { monogram: "VE", gradient: "linear-gradient(135deg, #0D9488, #2DD4BF)", text: "#FFFFFF" };
    if (s === "bagging") return { monogram: "BG", gradient: "linear-gradient(135deg, #16A34A, #4ADE80)", text: "#FFFFFF" };
    if (s.includes("random forest")) return { monogram: "RF", gradient: "linear-gradient(135deg, #15803D, #10B981)", text: "#FFFFFF" };
    if (s.includes("random subspace")) return { monogram: "RS", gradient: "linear-gradient(135deg, #0F766E, #06B6D4)", text: "#FFFFFF" };
    if (s.includes("random patches")) return { monogram: "RP", gradient: "linear-gradient(135deg, #047857, #34D399)", text: "#FFFFFF" };
    if (s.includes("pasting")) return { monogram: "PST", gradient: "linear-gradient(135deg, #65A30D, #84CC16)", text: "#FFFFFF" };
    if (s.includes("adaboost")) return { monogram: "ADA", gradient: "linear-gradient(135deg, #EA580C, #F59E0B)", text: "#FFFFFF" };
    if (s.includes("gradient boosting")) return { monogram: "GB", gradient: "linear-gradient(135deg, #D97706, #FBBF24)", text: "#FFFFFF" };
    if (s.includes("xgboost")) return { monogram: "XG", gradient: "linear-gradient(135deg, #14532D, #16A34A)", text: "#FFFFFF" };
    if (s.includes("catboost")) return { monogram: "CB", gradient: "linear-gradient(135deg, #B45309, #F59E0B)", text: "#FFFFFF" };
    if (s.includes("lightgbm")) return { monogram: "LGB", gradient: "linear-gradient(135deg, #4D7C0F, #84CC16)", text: "#FFFFFF" };
    if (s.includes("stacking")) return { monogram: "STK", gradient: "linear-gradient(135deg, #6D28D9, #A855F7)", text: "#FFFFFF" };
    if (s.includes("blending")) return { monogram: "BLD", gradient: "linear-gradient(135deg, #9333EA, #EC4899)", text: "#FFFFFF" };
    if (s.includes("k-means")) return { monogram: "KM", gradient: "linear-gradient(135deg, #0891B2, #0284C7)", text: "#FFFFFF" };
    if (s.includes("hierarchical")) return { monogram: "HC", gradient: "linear-gradient(135deg, #3B82F6, #6366F1)", text: "#FFFFFF" };
    if (s.includes("dbscan")) return { monogram: "DBS", gradient: "linear-gradient(135deg, #BE123C, #FB7185)", text: "#FFFFFF" };
    if (s.includes("pca") || s.includes("principal component")) return { monogram: "PCA", gradient: "linear-gradient(135deg, #1E293B, #475569)", text: "#FFFFFF" };

    // Deep Learning & Neural Architectures
    if (s.includes("mlp") || s.includes("multi-layer perceptron")) return { monogram: "MLP", gradient: "linear-gradient(135deg, #4338CA, #818CF8)", text: "#FFFFFF" };
    if (s.includes("ann") || s.includes("artificial neural")) return { monogram: "ANN", gradient: "linear-gradient(135deg, #EC4899, #8B5CF6)", text: "#FFFFFF" };
    if (s === "cnn") return { monogram: "CNN", gradient: "linear-gradient(135deg, #065F46, #10B981)", text: "#FFFFFF" };
    if (s.includes("lenet")) return { monogram: "LN", gradient: "linear-gradient(135deg, #0284C7, #22D3EE)", text: "#FFFFFF" };
    if (s.includes("alexnet")) return { monogram: "AN", gradient: "linear-gradient(135deg, #2563EB, #60A5FA)", text: "#FFFFFF" };
    if (s === "vgg") return { monogram: "VGG", gradient: "linear-gradient(135deg, #7C3AED, #C084FC)", text: "#FFFFFF" };
    if (s.includes("googlenet")) return { monogram: "GN", gradient: "linear-gradient(135deg, #059669, #34D399)", text: "#FFFFFF" };
    if (s.includes("resnet")) return { monogram: "RN", gradient: "linear-gradient(135deg, #DC2626, #F87171)", text: "#FFFFFF" };
    if (s.includes("densenet")) return { monogram: "DN", gradient: "linear-gradient(135deg, #0F766E, #2DD4BF)", text: "#FFFFFF" };
    if (s.includes("xception")) return { monogram: "XC", gradient: "linear-gradient(135deg, #9333EA, #F472B6)", text: "#FFFFFF" };
    if (s.includes("mobilenet")) return { monogram: "MN", gradient: "linear-gradient(135deg, #EA580C, #FB923C)", text: "#FFFFFF" };
    if (s.includes("bilstm")) return { monogram: "BiL", gradient: "linear-gradient(135deg, #6D28D9, #EC4899)", text: "#FFFFFF" };
    if (s.includes("bidirectional rnn")) return { monogram: "BRN", gradient: "linear-gradient(135deg, #4F46E5, #06B6D4)", text: "#FFFFFF" };
    if (s === "rnn") return { monogram: "RNN", gradient: "linear-gradient(135deg, #0369A1, #38BDF8)", text: "#FFFFFF" };
    if (s === "lstm") return { monogram: "LSTM", gradient: "linear-gradient(135deg, #7E22CE, #A855F7)", text: "#FFFFFF" };
    if (s === "gru") return { monogram: "GRU", gradient: "linear-gradient(135deg, #0F766E, #14B8A6)", text: "#FFFFFF" };
    if (s.includes("self-attention")) return { monogram: "SA", gradient: "linear-gradient(135deg, #DB2777, #F43F5E)", text: "#FFFFFF" };
    if (s.includes("attention")) return { monogram: "ATT", gradient: "linear-gradient(135deg, #E11D48, #FB923C)", text: "#FFFFFF" };
    if (s.includes("transformer")) return { monogram: "TF", gradient: "linear-gradient(135deg, #1D4ED8, #7C3AED)", text: "#FFFFFF" };

    // Deterministic gradient palette fallback
    const gradientPalette = [
      "linear-gradient(135deg, #4338CA, #6366F1)",
      "linear-gradient(135deg, #047857, #10B981)",
      "linear-gradient(135deg, #D97706, #F59E0B)",
      "linear-gradient(135deg, #BE123C, #F43F5E)",
      "linear-gradient(135deg, #6D28D9, #A855F7)",
      "linear-gradient(135deg, #0F766E, #14B8A6)",
      "linear-gradient(135deg, #0369A1, #38BDF8)",
      "linear-gradient(135deg, #1D4ED8, #3B82F6)",
      "linear-gradient(135deg, #A21CAF, #EC4899)",
      "linear-gradient(135deg, #0891B2, #22D3EE)",
    ];

    let hash = 0;
    for (let i = 0; i < raw.length; i++) {
      hash = (hash << 5) - hash + raw.charCodeAt(i);
      hash |= 0;
    }
    const gradient = gradientPalette[Math.abs(hash) % gradientPalette.length];

    const words = raw.split(" ").filter(Boolean);
    const mono = words.length > 1 ? (words[0][0] + words[1][0]).toUpperCase() : raw.slice(0, 3).toUpperCase();

    return { monogram: mono, gradient, text: "#FFFFFF" };
  };

  const { monogram, gradient, text } = getDelthaConfig(name);

  return (
    <div
      className={`${boxClasses} flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105 shrink-0 overflow-hidden`}
      style={{ background: gradient }}
    >
      <span
        className={`font-hero ${textClasses} font-bold select-none`}
        style={{ color: text }}
      >
        {monogram}
      </span>
    </div>
  );
}
