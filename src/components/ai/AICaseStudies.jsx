"use client";
import React from "react";
import { motion } from "framer-motion";
import Title from "@/components/title";
import BorderBeam from "@/components/magicui/border-beam";

const caseStudies = [
  {
    client: "Global FinTech Platform",
    industry: "Financial Services",
    solution: "Autonomous Underwriting & Risk Evaluation Agent",
    highlight: "82% Faster Loan Decisions",
    stats: [
      { label: "Processing Time", value: "3 mins", note: "Down from 4 hours" },
      { label: "Annual Savings", value: "$1.2M+", note: "Operational overhead" },
      { label: "Accuracy Rate", value: "99.8%", note: "Risk scoring precision" },
    ],
    summary:
      "Architected a multi-agent validation pipeline connecting live credit bureau APIs, bank statement parsers, and fraud detection models with human-in-the-loop escalation.",
    stack: ["LangGraph", "FastAPI", "Pinecone", "Claude 3.5 Sonnet"],
  },
  {
    client: "MedTech Healthcare Network",
    industry: "Healthcare & Life Sciences",
    solution: "HIPAA-Compliant Diagnostic & Records RAG",
    highlight: "99.4% Parsing Precision",
    stats: [
      { label: "Intake Speed", value: "4.5x", note: "Faster patient onboarding" },
      { label: "Compliance", value: "100%", note: "Zero-retention private cloud" },
      { label: "Doctor CSAT", value: "4.9/5", note: "Clinical adoption" },
    ],
    summary:
      "Built a secure, private enterprise RAG engine enabling physicians to query complex longitudinal patient histories, lab scans, and clinical trials with verified citation grounding.",
    stack: ["Llama 3.3 (Self-Hosted)", "Qdrant", "vLLM", "AWS GovCloud"],
  },
  {
    client: "HyperScale E-Commerce Brand",
    industry: "Retail & E-Commerce",
    solution: "Omnichannel Autonomous Support & Personalization",
    highlight: "+42% Conversion Uplift",
    stats: [
      { label: "Autonomous Resolution", value: "78%", note: "Tier-1 tickets handled" },
      { label: "Response Latency", value: "<2 sec", note: "Instant customer resolution" },
      { label: "Cart Value", value: "+22%", note: "Dynamic recommendation" },
    ],
    summary:
      "Engineered an automated customer agent handling tracking, returns, order modification, and personalized cross-selling across Web, WhatsApp, and Email.",
    stack: ["Next.js 15", "LangChain", "OpenAI GPT-4o", "Shopify API"],
  },
];

export default function AICaseStudies({ onOpenStrategyModal }) {
  return (
    <div className="py-16 md:py-24 relative overflow-hidden">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
          <span>🏆 Proven Enterprise Impact</span>
        </div>
        <Title title="Proven AI Transformations & Measurable Results" className="text-center" />
        <p className="text-gray-600 dark:text-gray-400 mt-3 text-base md:text-lg">
          Explore how our custom AI architectures and autonomous agent systems drive measurable revenue, eliminate manual bottlenecks, and cut operational costs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {caseStudies.map((study, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-7 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            <BorderBeam size={240} duration={14} delay={idx * 3} />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  {study.industry}
                </span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-mainColor/10 dark:bg-emerald-950/60 text-mainColor dark:text-emerald-400 border border-mainColor/30">
                  {study.highlight}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-mainColor transition-colors">
                {study.solution}
              </h3>

              <div className="text-xs text-gray-500 dark:text-gray-400 mb-5 font-medium">
                Client: {study.client}
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-2 py-4 mb-5 border-y border-gray-100 dark:border-gray-800">
                {study.stats.map((st, sIdx) => (
                  <div key={sIdx} className="text-center">
                    <div className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                      {st.value}
                    </div>
                    <div className="text-[10px] text-gray-500 dark:text-gray-400 leading-tight">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                {study.summary}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {study.stack.map((item, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-[10px] font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <button
                onClick={() => {
                  if (onOpenStrategyModal) onOpenStrategyModal(`${study.solution} Case Study`);
                }}
                className="w-full py-2.5 px-4 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-mainColor to-indigo-600 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-1.5"
              >
                <span>Request Case Study Architecture</span>
                <span>→</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
