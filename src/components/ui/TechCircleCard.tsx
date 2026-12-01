"use client";

import React, { useState } from "react";

interface TechCircleCardProps {
  name: string;
}

const officialLogoMap: Record<string, string> = {
  // Agents & LLMs
  langchain: "/icons/tech/langchain.svg",
  langgraph: "/icons/tech/langgraph.svg",
  mcp: "/icons/tech/mcp.png",
  "model context protocol": "/icons/tech/mcp.png",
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
  "google maps": "/icons/tech/googlemaps.svg",

  // Backend, Cloud & Infra
  python: "/icons/tech/python.svg",
  fastapi: "/icons/tech/fastapi.svg",
  postgresql: "/icons/tech/postgres.svg",
  mongodb: "/icons/tech/mongodb.svg",
  supabase: "/icons/tech/supabase.svg",
  docker: "/icons/tech/docker.svg",
  aws: "/icons/tech/aws.svg",
  git: "/icons/tech/git.svg",
  linux: "/icons/tech/linux.svg",

  // Eval & Observability
  langsmith: "/icons/tech/langsmith.png",
  deepeval: "/icons/tech/deepeval.png",
  "github actions": "/icons/tech/githubactions.svg",
  vercel: "/icons/tech/vercel.svg",
  qdrant: "/icons/tech/qdrant.svg",
};

// Deterministic vibrant random fill color palette
const randomPalette = [
  "#4f46e5", // Indigo
  "#059669", // Emerald
  "#d97706", // Amber
  "#e11d48", // Rose
  "#7c3aed", // Violet
  "#0d9488", // Teal
  "#0284c7", // Sky Blue
  "#ea580c", // Deep Orange
  "#c026d3", // Fuchsia
  "#16a34a", // Green
  "#dc2626", // Red
  "#4338ca", // Royal Blue
  "#0891b2", // Cyan
  "#9333ea", // Purple
];

function getDelthaFallback(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash << 5) - hash + name.charCodeAt(i);
    hash |= 0;
  }
  const color = randomPalette[Math.abs(hash) % randomPalette.length];

  const words = name.trim().split(/[\s\-_/]+/).filter(Boolean);
  let monogram = "";
  if (words.length > 1) {
    monogram = (words[0][0] + words[1][0]).toUpperCase();
  } else if (name.length <= 4) {
    monogram = name.toUpperCase();
  } else {
    monogram = name.slice(0, 3).toUpperCase();
  }

  return { color, monogram };
}

export function TechCircleCard({ name }: TechCircleCardProps) {
  const [imgError, setImgError] = useState(false);
  const normalized = name.toLowerCase().trim();

  let officialUrl = officialLogoMap[normalized];
  if (!officialUrl) {
    const matchKey = Object.keys(officialLogoMap).find((k) => normalized.includes(k));
    if (matchKey) {
      officialUrl = officialLogoMap[matchKey];
    }
  }

  const { color, monogram } = getDelthaFallback(name);
  const isTransparentSvg = officialUrl
    ? officialUrl.includes("langgraph") ||
      officialUrl.includes("langchain") ||
      officialUrl.includes("keras") ||
      officialUrl.includes("qdrant") ||
      officialUrl.includes("googlemaps") ||
      officialUrl.includes("huggingface")
    : false;

  return (
    <div className="flex flex-col items-center gap-2 group cursor-default" title={name}>
      {/* Circular Card matching reference image */}
      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-slate-200/90 bg-white shadow-xs flex items-center justify-center overflow-hidden transition-all duration-200 group-hover:scale-105 group-hover:border-slate-400 group-hover:shadow-md shrink-0">
        {officialUrl && !imgError ? (
          <img
            src={officialUrl}
            alt={name}
            onError={() => setImgError(true)}
            className={`w-full h-full ${isTransparentSvg ? "p-2.5 object-contain" : "object-cover"} select-none pointer-events-none rounded-full`}
            loading="eager"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center select-none"
            style={{ backgroundColor: color }}
          >
            <span className="font-hero text-xs sm:text-sm font-black text-white tracking-wider">
              {monogram}
            </span>
          </div>
        )}
      </div>

      {/* Technology Name */}
      <span className="text-[11px] sm:text-xs font-mono font-medium text-slate-800 text-center leading-tight line-clamp-2 max-w-[85px] group-hover:text-black transition-colors">
        {name}
      </span>
    </div>
  );
}
