"use client";
import React from "react";
import { motion } from "framer-motion";
import Title from "@/components/title";
import BorderBeam from "@/components/magicui/border-beam";
import { ArrowRight, Sparkles, TrendingUp, ShieldCheck, Zap } from "lucide-react";

const caseStudies = [
  {
    client: "Global FinTech Platform",
    industry: "FinTech & Banking",
    solution: "Autonomous Underwriting & Risk Evaluation Agent",
    highlight: "82% Faster Decisions",
    stats: [
      { label: "Processing", value: "3 mins", note: "Down from 4 hrs" },
      { label: "Savings", value: "$1.2M+", note: "Annually" },
      { label: "Accuracy", value: "99.8%", note: "Risk scoring" },
    ],
    summary:
      "Architected a multi-agent validation pipeline connecting live credit bureau APIs, bank statement parsers, and fraud models with human-in-the-loop escalation.",
    stack: ["LangGraph", "FastAPI", "Pinecone", "Claude 3.5 Sonnet"],
  },
  {
    client: "MedTech Healthcare Network",
    industry: "MedTech & Health",
    solution: "HIPAA-Compliant Diagnostic & Records RAG",
    highlight: "99.4% Precision",
    stats: [
      { label: "Intake Speed", value: "4.5x", note: "Faster onboarding" },
      { label: "Compliance", value: "100%", note: "Zero-retention" },
      { label: "Doctor CSAT", value: "4.9/5", note: "Clinical score" },
    ],
    summary:
      "Built a secure, private enterprise RAG engine enabling physicians to query complex longitudinal patient histories, lab scans, and clinical trials with verified citations.",
    stack: ["Llama 3.3", "Qdrant", "vLLM", "AWS GovCloud"],
  },
  {
    client: "HyperScale E-Commerce Brand",
    industry: "Retail & E-Commerce",
    solution: "Omnichannel Autonomous Support & Personalization",
    highlight: "+42% Conversion",
    stats: [
      { label: "Resolution", value: "78%", note: "Tier-1 tickets" },
      { label: "Latency", value: "<2 sec", note: "Instant answers" },
      { label: "Cart Value", value: "+22%", note: "Dynamic cross-sell" },
    ],
    summary:
      "Engineered an automated customer agent handling tracking, returns, order modification, and personalized cross-selling across Web, WhatsApp, and Email.",
    stack: ["Next.js 15", "LangChain", "GPT-4o", "Shopify API"],
  },
];

export default function AICaseStudies({ onOpenStrategyModal }) {
  return (
    <div className="py-16 md:py-24 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-mainColor/10 dark:bg-mainColor/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="text-center max-w-3xl mx-auto mb-14 px-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-mainColor/10 dark:bg-mainColor/20 border border-mainColor/30 text-mainColor dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Proven Enterprise Impact</span>
        </div>
        <Title title="Proven AI Transformations & Measurable Results" className="text-center" />
        <p className="text-gray-600 dark:text-gray-400 mt-3 text-base md:text-lg max-w-2xl mx-auto">
          Explore how our custom AI architectures and autonomous agent systems drive measurable revenue, eliminate manual bottlenecks, and cut operational costs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto px-4 sm:px-6">
        {caseStudies.map((study, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-2xl bg-white dark:bg-gray-900/90 backdrop-blur-xl border border-gray-200/80 dark:border-gray-800 p-6 sm:p-7 shadow-lg hover:shadow-2xl hover:border-mainColor/50 dark:hover:border-mainColor/40 transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            <BorderBeam size={220} duration={14} delay={idx * 3} />

            <div>
              {/* Header: Clean Industry Badge & Highlight Metric */}
              <div className="flex items-center justify-between gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700/60">
                  {study.industry}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-mainColor/10 dark:bg-emerald-950/80 text-mainColor dark:text-emerald-400 border border-mainColor/30">
                  <Zap className="w-3 h-3" />
                  <span>{study.highlight}</span>
                </span>
              </div>

              {/* Solution Title */}
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white mb-1.5 leading-snug group-hover:text-mainColor dark:group-hover:text-emerald-400 transition-colors">
                {study.solution}
              </h3>

              <div className="text-xs text-gray-500 dark:text-gray-400 mb-5 font-medium">
                Client: <span className="text-gray-800 dark:text-gray-200 font-semibold">{study.client}</span>
              </div>

              {/* 3 Sleek Stat Tiles */}
              <div className="grid grid-cols-3 gap-2 my-5">
                {study.stats.map((st, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-800 text-center flex flex-col justify-center"
                  >
                    <div className="text-base sm:text-lg font-black text-mainColor dark:text-emerald-400 tracking-tight">
                      {st.value}
                    </div>
                    <div className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 leading-tight mt-0.5 truncate">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary Description */}
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                {study.summary}
              </p>
            </div>

            <div>
              {/* Tech Stack Chips */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {study.stack.map((item, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-[10px] font-semibold border border-gray-200/50 dark:border-gray-700/50"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Action Button */}
              <button
                onClick={() => {
                  if (onOpenStrategyModal) onOpenStrategyModal(`${study.solution} Case Study`);
                }}
                className="w-full py-3 px-4 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-mainColor via-indigo-600 to-purple-600 hover:from-mainColor/90 hover:to-purple-600/90 shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group/btn"
              >
                <span>Request Case Study Architecture</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
