"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import BorderBeam from "@/components/magicui/border-beam";
import Title from "@/components/title";

const industries = [
  { id: "fintech", label: "FinTech & Banking", icon: "💳", multiplier: 1.25, baseHours: 1800 },
  { id: "healthcare", label: "Healthcare & Life Sciences", icon: "🏥", multiplier: 1.3, baseHours: 2100 },
  { id: "ecommerce", label: "E-Commerce & Retail", icon: "🛍️", multiplier: 1.0, baseHours: 1400 },
  { id: "saas", label: "B2B SaaS & Tech", icon: "⚡", multiplier: 1.1, baseHours: 1600 },
  { id: "logistics", label: "Logistics & Supply Chain", icon: "🚚", multiplier: 1.15, baseHours: 1750 },
  { id: "legal", label: "Legal & Professional Services", icon: "⚖️", multiplier: 1.2, baseHours: 1900 },
];

const solutionTypes = [
  {
    id: "agents",
    name: "Autonomous Multi-Agent Workflows",
    desc: "Autonomous reasoning, multi-step tool execution, automated research & operations",
    costBase: 6500,
    weeksBase: 5,
    roiBase: 340,
    stack: ["LangGraph", "CrewAI", "Anthropic Claude 3.5", "FastAPI", "PostgreSQL"],
    deliverables: [
      "Custom multi-agent state graph",
      "Enterprise CRM & API integrations",
      "Human-in-the-loop validation UI",
      "Automated logging & telemetry",
    ],
  },
  {
    id: "rag",
    name: "Enterprise RAG & Private Knowledge Base",
    desc: "Zero-hallucination semantic search over private company documents & databases",
    costBase: 4500,
    weeksBase: 4,
    roiBase: 280,
    stack: ["Pinecone / Qdrant", "Cohere Rerank", "OpenAI / Gemini", "Next.js", "LangChain"],
    deliverables: [
      "Hybrid vector + keyword search pipeline",
      "Document ingestion (PDF, DOCX, SQL)",
      "Role-Based Access Control (RBAC)",
      "Source citation grounding UI",
    ],
  },
  {
    id: "fine-tuning",
    name: "Custom LLM Fine-Tuning & Private Local AI",
    desc: "Bespoke models (Llama 3, DeepSeek, Mistral) fine-tuned on proprietary domain data",
    costBase: 8500,
    weeksBase: 6,
    roiBase: 420,
    stack: ["Llama 3.3 / DeepSeek", "vLLM", "PyTorch", "Hugging Face", "AWS/GCP VPC"],
    deliverables: [
      "Data cleaning & LoRA fine-tuning",
      "Private self-hosted inference server",
      "Zero data training leakage guarantee",
      "Sub-50ms latency optimization",
    ],
  },
  {
    id: "vision",
    name: "Vision AI & Intelligent Document OCR",
    desc: "Automated extraction from invoices, medical charts, IDs & quality inspections",
    costBase: 5500,
    weeksBase: 4,
    roiBase: 310,
    stack: ["Multimodal LLMs", "YOLO / OpenCV", "Python", "Docker", "FastAPI"],
    deliverables: [
      "99.4% precision structured JSON parser",
      "Batch document upload & export",
      "Confidence score calibration",
      "Webhook & ERP sync",
    ],
  },
  {
    id: "saas",
    name: "Full-Stack AI-Native Web / Mobile App",
    desc: "Complete end-to-end AI product with billing, streaming UI, auth & cloud scale",
    costBase: 7500,
    weeksBase: 6,
    roiBase: 360,
    stack: ["Next.js 15", "React Native", "TailwindCSS", "Stripe", "Supabase / PG"],
    deliverables: [
      "Production-ready streaming UI/UX",
      "User authentication & subscription tiers",
      "Real-time token metering & analytics",
      "iOS & Android mobile deployment",
    ],
  },
];

export default function AIProjectCalculator({ onOpenStrategyModal }) {
  const [selectedIndustry, setSelectedIndustry] = useState(industries[3]); // B2B SaaS
  const [selectedSolution, setSelectedSolution] = useState(solutionTypes[0]); // Agents
  const [scaleLevel, setScaleLevel] = useState(2); // 1 = Startup, 2 = Growth, 3 = Enterprise

  // Calculations
  const scaleMultiplier = scaleLevel === 1 ? 0.8 : scaleLevel === 2 ? 1.0 : 1.6;
  const estimatedCostMin = Math.round((selectedSolution.costBase * selectedIndustry.multiplier * scaleMultiplier * 0.9) / 100) * 100;
  const estimatedCostMax = Math.round((selectedSolution.costBase * selectedIndustry.multiplier * scaleMultiplier * 1.35) / 100) * 100;
  const estimatedWeeks = Math.max(3, Math.round(selectedSolution.weeksBase * (scaleLevel === 3 ? 1.4 : 1)));
  const estimatedROI = Math.round(selectedSolution.roiBase * (selectedIndustry.multiplier > 1.1 ? 1.15 : 1));
  const annualHoursSaved = Math.round(selectedIndustry.baseHours * scaleMultiplier * 1.25);
  const costSavingsEstimate = (annualHoursSaved * 45).toLocaleString();

  return (
    <div id="ai-calculator-section" className="py-16 md:py-24 relative overflow-hidden">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-mainColor/10 dark:bg-mainColor/20 border border-mainColor/30 text-mainColor dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
          <span className="w-2 h-2 rounded-full bg-mainColor animate-pulse" />
          Interactive AI Feasibility & ROI Estimator
        </div>
        <Title title="Calculate Your AI Project Scope & Expected ROI" className="text-center" />
        <p className="text-gray-600 dark:text-gray-400 mt-3 text-base md:text-lg">
          Configure your industry and desired AI capability to see instant development timelines, recommended tech stacks, and projected cost savings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Select Industry */}
          <div className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-mainColor text-white text-xs">1</span>
              Select Your Industry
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
          <div className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-mainColor text-white text-xs">2</span>
              Select Target AI Solution
            </h4>
            <div className="space-y-2.5">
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
                    <div className="text-sm font-bold">{sol.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1">
                      {sol.desc}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      ~{sol.weeksBase} Wks
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Scale Level */}
          <div className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-mainColor text-white text-xs">3</span>
                Operational Scale
              </h4>
              <span className="text-xs font-bold text-mainColor dark:text-emerald-400">
                {scaleLevel === 1 ? "Startup / PoC (1-10 Users)" : scaleLevel === 2 ? "Growth Stage (10-100 Users)" : "Enterprise (100+ Users & High Concurrency)"}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="3"
              step="1"
              value={scaleLevel}
              onChange={(e) => setScaleLevel(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-mainColor"
            />
            <div className="flex justify-between text-[11px] text-gray-400 mt-2">
              <span>Quick PoC</span>
              <span>Growth / Team Scale</span>
              <span>Enterprise Scale</span>
            </div>
          </div>
        </div>

        {/* Results Blueprint Card */}
        <div className="lg:col-span-5 flex">
          <div className="relative w-full rounded-3xl bg-gradient-to-br from-white via-indigo-50/20 to-emerald-50/30 dark:from-[#0d1527] dark:via-[#0f172a] dark:to-[#09101f] border border-mainColor/30 dark:border-emerald-500/20 p-6 sm:p-8 shadow-2xl flex flex-col justify-between overflow-hidden">
            <BorderBeam size={280} duration={12} delay={0} />

            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-800">
                <div>
                  <span className="text-xs uppercase font-bold text-mainColor tracking-wider">
                    Estimated AI Blueprint
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-0.5">
                    {selectedSolution.name}
                  </h3>
                </div>
                <div className="text-2xl">🚀</div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 my-5">
                <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                    Estimated Timeline
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mt-0.5">
                    {estimatedWeeks} Weeks
                  </div>
                  <div className="text-[10px] text-emerald-500 font-semibold">Agile Sprint Delivery</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                    Projected ROI
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-mainColor dark:text-emerald-400 mt-0.5">
                    +{estimatedROI}%
                  </div>
                  <div className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">In Year 1</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                    Annual Hours Saved
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {annualHoursSaved.toLocaleString()} hrs
                  </div>
                  <div className="text-[10px] text-gray-500 dark:text-gray-400">~${costSavingsEstimate} Value</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                    Estimated Investment
                  </div>
                  <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mt-0.5">
                    ${estimatedCostMin.toLocaleString()} - ${estimatedCostMax.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-mainColor font-semibold">Milestone-Based</div>
                </div>
              </div>

              {/* Recommended Stack */}
              <div className="mb-4">
                <div className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Recommended Architecture Stack:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedSolution.stack.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Deliverables */}
              <div className="mb-5">
                <div className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Key Scope Deliverables:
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
            </div>

            {/* CTA */}
            <div className="pt-2">
              <button
                onClick={() => {
                  if (onOpenStrategyModal) {
                    onOpenStrategyModal(selectedSolution.name);
                  }
                }}
                className="w-full py-3.5 px-6 rounded-2xl font-bold text-white bg-gradient-to-r from-mainColor via-indigo-600 to-purple-600 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg"
              >
                <span>Request Custom Blueprint & Quote</span>
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              <div className="text-center text-[11px] text-gray-500 dark:text-gray-400 mt-2">
                Includes free 30-min architecture consultation with Senior AI Engineers.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
