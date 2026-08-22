"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BorderBeam from "@/components/magicui/border-beam";
import Title from "@/components/title";

const industries = [
  { id: "saas", label: "B2B SaaS & Tech", icon: "⚡", multiplier: 1.0, baseHours: 1400 },
  { id: "fintech", label: "FinTech & Payments", icon: "💳", multiplier: 1.2, baseHours: 1800 },
  { id: "healthcare", label: "HealthTech & MedTech", icon: "🏥", multiplier: 1.25, baseHours: 2000 },
  { id: "ecommerce", label: "E-Commerce & Retail", icon: "🛍️", multiplier: 0.95, baseHours: 1300 },
  { id: "logistics", label: "Logistics & Operations", icon: "🚚", multiplier: 1.1, baseHours: 1600 },
  { id: "creator", label: "Creator & AI Media", icon: "🎨", multiplier: 0.9, baseHours: 1200 },
];

const solutionTypes = [
  {
    id: "mvp",
    name: "Rapid 0 → 1 AI MVP Sprint",
    desc: "Fastest path from idea to working AI product in production with streaming UI & auth",
    costBase: 3500,
    weeksBase: 3,
    roiBase: 380,
    stack: ["Next.js 15", "Claude 3.5 Sonnet / OpenAI", "FastAPI", "Supabase", "TailwindCSS"],
    deliverables: [
      "Production-ready streaming AI interface",
      "User authentication & API rate-limiting",
      "Prompt engineering & vector index setup",
      "Vercel / Cloudflare edge deployment",
    ],
  },
  {
    id: "agents",
    name: "Autonomous Multi-Agent Workflows",
    desc: "Autonomous multi-step reasoning, tool calling, automated research, and task execution",
    costBase: 5500,
    weeksBase: 4,
    roiBase: 340,
    stack: ["LangGraph", "CrewAI", "Claude 3.5", "FastAPI", "PostgreSQL"],
    deliverables: [
      "Custom multi-agent state graph architecture",
      "CRM, database, & webhook integrations",
      "Human-in-the-loop validation UI",
      "Automated telemetry & task logging",
    ],
  },
  {
    id: "rag",
    name: "Zero-Hallucination Enterprise RAG",
    desc: "Semantic search over private company documents, PDFs, databases, and policies",
    costBase: 4200,
    weeksBase: 3,
    roiBase: 300,
    stack: ["Pinecone / Qdrant", "Cohere Rerank", "LlamaIndex", "Next.js", "OpenAI"],
    deliverables: [
      "Hybrid dense vector + BM25 search pipeline",
      "Automated document chunking & ingestion",
      "Role-Based Access Control (RBAC)",
      "Source citation grounding UI",
    ],
  },
  {
    id: "fine-tuning",
    name: "Custom Fine-Tuning & Private Local AI",
    desc: "Bespoke open-weights models (Llama 3.3, DeepSeek) deployed in private cloud",
    costBase: 6800,
    weeksBase: 5,
    roiBase: 420,
    stack: ["Llama 3.3 / DeepSeek", "vLLM", "PyTorch", "Hugging Face", "AWS/GCP VPC"],
    deliverables: [
      "Proprietary dataset curation & LoRA fine-tuning",
      "Private self-hosted inference cluster",
      "Zero data training leakage guarantee",
      "Sub-40ms latency optimization",
    ],
  },
  {
    id: "vision",
    name: "Vision AI & Document OCR Pipeline",
    desc: "Automated extraction from invoices, contracts, IDs & receipts into verified JSON",
    costBase: 4800,
    weeksBase: 4,
    roiBase: 310,
    stack: ["Multimodal LLMs", "YOLO / OpenCV", "Python", "Docker", "FastAPI"],
    deliverables: [
      "99.4% precision structured schema parser",
      "Batch document upload & webhook dispatch",
      "Confidence score calibration UI",
      "Automated audit logs & error handling",
    ],
  },
];

const featureAddons = [
  { id: "voice", label: "🎙️ Real-Time Voice AI Agent", cost: 1200, weeks: 1 },
  { id: "mobile", label: "📱 React Native Mobile App (iOS/Android)", cost: 1800, weeks: 1.5 },
  { id: "evals", label: "📊 Automated AI Evals & Observability (LangSmith)", cost: 800, weeks: 0.5 },
  { id: "private", label: "🔒 Private VPC / Air-Gapped Cloud Setup", cost: 1400, weeks: 1 },
];

export default function AIProjectCalculator({ onOpenStrategyModal }) {
  const [selectedIndustry, setSelectedIndustry] = useState(industries[0]); // B2B SaaS
  const [selectedSolution, setSelectedSolution] = useState(solutionTypes[0]); // Rapid MVP
  const [stageLevel, setStageLevel] = useState(1); // 1 = Rapid MVP, 2 = Growth Product, 3 = Scale-Up
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [copied, setCopied] = useState(false);

  const toggleAddon = (addonId) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter((id) => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  // Calculations
  const stageMultiplier = stageLevel === 1 ? 0.85 : stageLevel === 2 ? 1.0 : 1.45;
  const addonsCost = selectedAddons.reduce((sum, id) => {
    const addon = featureAddons.find((a) => a.id === id);
    return sum + (addon ? addon.cost : 0);
  }, 0);
  const addonsWeeks = selectedAddons.reduce((sum, id) => {
    const addon = featureAddons.find((a) => a.id === id);
    return sum + (addon ? addon.weeks : 0);
  }, 0);

  const estimatedCostMin = Math.round(((selectedSolution.costBase * selectedIndustry.multiplier * stageMultiplier + addonsCost) * 0.9) / 100) * 100;
  const estimatedCostMax = Math.round(((selectedSolution.costBase * selectedIndustry.multiplier * stageMultiplier + addonsCost) * 1.25) / 100) * 100;
  const estimatedWeeks = Math.max(2, Math.round(selectedSolution.weeksBase * stageMultiplier + addonsWeeks));
  const estimatedROI = Math.round(selectedSolution.roiBase * (selectedIndustry.multiplier > 1.05 ? 1.15 : 1));
  const annualHoursSaved = Math.round(selectedIndustry.baseHours * stageMultiplier * 1.2);
  const costSavingsEstimate = (annualHoursSaved * 40).toLocaleString();

  const handleCopyBlueprint = () => {
    const blueprintText = `Qubartech AI Project Blueprint
Solution: ${selectedSolution.name}
Industry: ${selectedIndustry.label}
Stage: ${stageLevel === 1 ? "Rapid MVP" : stageLevel === 2 ? "Growth Product" : "Scale-Up System"}
Est. Timeline: ${estimatedWeeks} Weeks
Est. Investment: $${estimatedCostMin.toLocaleString()} - $${estimatedCostMax.toLocaleString()}
Projected Year 1 ROI: +${estimatedROI}% (~$${costSavingsEstimate} saved)
Tech Stack: ${selectedSolution.stack.join(", ")}
Addons: ${selectedAddons.length > 0 ? selectedAddons.join(", ") : "None"}
Deliverables:
- ${selectedSolution.deliverables.join("\n- ")}`;

    navigator.clipboard.writeText(blueprintText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div id="ai-calculator-section" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-mainColor/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-mainColor/10 dark:bg-mainColor/20 border border-mainColor/30 text-mainColor dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-mainColor animate-pulse" />
          ⚡ Founder-Friendly AI Feasibility & MVP Scope Estimator
        </div>
        <Title title="Calculate Your AI Project Scope & MVP Timeline" className="text-center" />
        <p className="text-gray-600 dark:text-gray-400 mt-3 text-base md:text-lg">
          Designed for startup founders and agile teams. Select your solution and desired features to receive instant sprint estimates, recommended tech stacks, and estimated ROI with zero agency fluff.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto relative z-10">
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-5">
          {/* Step 1: Select Industry */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-mainColor text-white text-xs">1</span>
              Industry / Business Model
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {industries.map((ind) => (
                <button
                  key={ind.id}
                  onClick={() => setSelectedIndustry(ind)}
                  className={`p-3 rounded-2xl text-left border transition-all duration-200 flex flex-col justify-between ${
                    selectedIndustry.id === ind.id
                      ? "border-mainColor bg-mainColor/10 dark:bg-mainColor/20 text-mainColor dark:text-emerald-400 shadow-sm ring-1 ring-mainColor"
                      : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 bg-gray-50/50 dark:bg-gray-800/40 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  <span className="text-xl mb-1">{ind.icon}</span>
                  <span className="text-xs font-semibold leading-snug">{ind.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Select Solution Type */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-mainColor text-white text-xs">2</span>
              Core AI Solution Focus
            </h4>
            <div className="space-y-2">
              {solutionTypes.map((sol) => (
                <button
                  key={sol.id}
                  onClick={() => setSelectedSolution(sol)}
                  className={`w-full p-3.5 rounded-2xl text-left border transition-all duration-200 flex items-center justify-between gap-3 ${
                    selectedSolution.id === sol.id
                      ? "border-mainColor bg-mainColor/10 dark:bg-mainColor/20 text-mainColor dark:text-emerald-400 shadow-sm ring-1 ring-mainColor"
                      : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 bg-gray-50/50 dark:bg-gray-800/40 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  <div>
                    <div className="text-xs sm:text-sm font-bold">{sol.name}</div>
                    <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1">
                      {sol.desc}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      ~{sol.weeksBase} Wks
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Scope / Stage Level */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-mainColor text-white text-xs">3</span>
                Project Sprint Scope
              </h4>
              <span className="text-xs font-bold text-mainColor dark:text-emerald-400">
                {stageLevel === 1 ? "🚀 Rapid AI MVP Sprint (2-3 Wks)" : stageLevel === 2 ? "📈 Full Production Product (4-6 Wks)" : "🏢 Enterprise Scale-Up Platform"}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="3"
              step="1"
              value={stageLevel}
              onChange={(e) => setStageLevel(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-mainColor"
            />
            <div className="flex justify-between text-[11px] text-gray-400 mt-2">
              <span>Rapid MVP (2-3 Wks)</span>
              <span>Production Launch (4-6 Wks)</span>
              <span>Scale-Up Platform</span>
            </div>
          </div>

          {/* Step 4: Optional Feature Addons */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-mainColor text-white text-xs">4</span>
              Optional Architecture Enhancements
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {featureAddons.map((addon) => {
                const isSelected = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`p-3 rounded-2xl text-left border transition-all text-xs font-medium flex items-center justify-between ${
                      isSelected
                        ? "border-indigo-500 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-bold"
                        : "border-gray-200 dark:border-gray-800 hover:border-gray-300 text-gray-600 dark:text-gray-400 bg-gray-50/50 dark:bg-gray-800/40"
                    }`}
                  >
                    <span>{addon.label}</span>
                    <span className="text-[10px] opacity-75 font-mono">
                      {isSelected ? "✓ Added" : "+Add"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results Blueprint Card */}
        <div className="lg:col-span-5 flex">
          <div className="relative w-full rounded-3xl bg-gradient-to-br from-white via-indigo-50/30 to-emerald-50/40 dark:from-[#0d1527] dark:via-[#0f172a] dark:to-[#09101f] border border-mainColor/30 dark:border-emerald-500/20 p-6 sm:p-8 shadow-2xl flex flex-col justify-between overflow-hidden">
            <BorderBeam size={280} duration={12} delay={0} />

            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-800">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-mainColor/15 text-mainColor dark:text-emerald-400 text-[10px] uppercase font-bold tracking-wider">
                    <span>⚡ Instant AI MVP Blueprint</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1">
                    {selectedSolution.name}
                  </h3>
                </div>
                <div className="text-2xl">🚀</div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 my-5">
                <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60 shadow-sm">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                    Estimated Sprint
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white mt-0.5">
                    {estimatedWeeks} Weeks
                  </div>
                  <div className="text-[10px] text-emerald-500 font-semibold">0 → 1 Launch Velocity</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60 shadow-sm">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                    Projected Year 1 ROI
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold text-mainColor dark:text-emerald-400 mt-0.5">
                    +{estimatedROI}%
                  </div>
                  <div className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">Net Efficiency Gain</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60 shadow-sm">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                    Annual Hours Saved
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {annualHoursSaved.toLocaleString()} hrs
                  </div>
                  <div className="text-[10px] text-gray-500 dark:text-gray-400">~${costSavingsEstimate} Value</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60 shadow-sm">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                    Estimated Investment
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white mt-0.5">
                    ${estimatedCostMin.toLocaleString()} - ${estimatedCostMax.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-mainColor font-semibold">Milestone-Based</div>
                </div>
              </div>

              {/* Recommended Stack */}
              <div className="mb-4">
                <div className="text-[11px] font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Recommended AI-Native Stack:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedSolution.stack.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-[11px] font-semibold"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Deliverables Checklist */}
              <div className="mb-4">
                <div className="text-[11px] font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Scope Deliverables:
                </div>
                <ul className="space-y-1.5 text-xs text-gray-700 dark:text-gray-300">
                  {selectedSolution.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-mainColor font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Founder Perks */}
              <div className="p-3 rounded-2xl bg-white/70 dark:bg-gray-900/70 border border-gray-200/60 dark:border-gray-800 text-[11px] space-y-1 text-gray-600 dark:text-gray-300 mb-4">
                <div className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                  <span>🤝 Startup Founder Guarantees:</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span>100% IP & Code Ownership Transferred</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span>Direct Founder & Lead Architect Collaboration</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  if (onOpenStrategyModal) {
                    onOpenStrategyModal(selectedSolution.name);
                  }
                }}
                className="w-full py-3.5 px-6 rounded-2xl font-bold text-white bg-gradient-to-r from-mainColor via-indigo-600 to-purple-600 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg text-sm"
              >
                <span>Request Custom AI Blueprint & Quote</span>
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

              <button
                onClick={handleCopyBlueprint}
                className="w-full py-2 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition flex items-center justify-center gap-1.5"
              >
                <span>{copied ? "✓ Copied Spec to Clipboard!" : "📋 Copy Calculated AI Spec"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
