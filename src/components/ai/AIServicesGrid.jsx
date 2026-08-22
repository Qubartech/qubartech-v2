"use client";
import React from "react";
import { motion } from "framer-motion";
import BorderBeam from "@/components/magicui/border-beam";
import Title from "@/components/title";

const aiServices = [
  {
    id: "agents",
    title: "Autonomous AI Agents & Workflows",
    badge: "Most Requested",
    badgeColor: "from-emerald-500 to-teal-500",
    icon: "🤖",
    description:
      "Design and deploy self-governing multi-agent systems that coordinate, reason, call external APIs, and execute complex business operations 24/7 with human-in-the-loop safeguards.",
    capabilities: [
      "Multi-Agent Orchestration (LangGraph, CrewAI)",
      "Autonomous Tool Execution & ERP/CRM Sync",
      "Self-Correcting Reasoning & Validation Loops",
      "Live Human-in-the-Loop Approval Dashboards",
    ],
    tech: ["LangGraph", "CrewAI", "Claude 3.5", "FastAPI"],
  },
  {
    id: "rag",
    title: "Enterprise RAG & Hybrid Knowledge",
    badge: "Zero Hallucination",
    badgeColor: "from-blue-500 to-cyan-500",
    icon: "🔍",
    description:
      "Transform your proprietary internal documentation, databases, and policies into conversational intelligence with precise semantic grounding, verified citations, and strict RBAC.",
    capabilities: [
      "Hybrid Vector + BM25 Reciprocal Rank Fusion",
      "Vector DB Scale (Pinecone, Qdrant, PGVector)",
      "Cohere / BAAI Context Reranking & Compression",
      "Enterprise Multi-Tenant Security & RBAC",
    ],
    tech: ["Pinecone", "Qdrant", "Cohere", "LlamaIndex"],
  },
  {
    id: "fine-tuning",
    title: "Custom LLM Fine-Tuning & Private AI",
    badge: "100% Data Privacy",
    badgeColor: "from-purple-500 to-indigo-500",
    icon: "🧠",
    description:
      "Train, fine-tune, and host bespoke open-source models (Llama 3, DeepSeek, Mistral) in your private cloud with zero risk of third-party training leakage and sub-50ms latency.",
    capabilities: [
      "LoRA & QLoRA Parameter-Efficient Fine-Tuning",
      "Domain Adaptation (Healthcare, Legal, Finance)",
      "Self-Hosted Deployment (vLLM, TensorRT, Ollama)",
      "Air-Gapped & Private VPC Sovereign AI",
    ],
    tech: ["Llama 3.3", "DeepSeek", "vLLM", "PyTorch"],
  },
  {
    id: "predictive",
    title: "Predictive AI & Deep Learning",
    badge: "Measurable ROI",
    badgeColor: "from-amber-500 to-orange-500",
    icon: "📈",
    description:
      "Harness machine learning models to forecast demand, prevent customer churn, detect financial fraud in milliseconds, and optimize mission-critical business decision making.",
    capabilities: [
      "Real-Time Time-Series Forecasting",
      "Anomaly Detection & Financial Risk Scoring",
      "Personalized Recommendation Engines",
      "Automated Continuous Model Retraining Pipelines",
    ],
    tech: ["PyTorch", "Scikit-Learn", "LightGBM", "BigQuery"],
  },
  {
    id: "vision",
    title: "Vision AI & Document Extraction (IDP)",
    badge: "99.4% Precision",
    badgeColor: "from-rose-500 to-pink-500",
    icon: "👁️",
    description:
      "Eliminate manual paperwork with vision pipelines that ingest invoices, contracts, IDs, and medical documents into validated structured JSON schemas with automated audit trails.",
    capabilities: [
      "Intelligent Document Processing (IDP & OCR)",
      "Multimodal Vision Schema Parsing (GPT-4o, Claude)",
      "Manufacturing Defect & Quality Inspection",
      "High-Volume Batch Processing & Webhook Dispatch",
    ],
    tech: ["OpenCV", "YOLO", "Multimodal LLMs", "FastAPI"],
  },
  {
    id: "saas",
    title: "Full-Stack AI-Native Web & Mobile SaaS",
    badge: "Production Ready",
    badgeColor: "from-teal-500 to-emerald-500",
    icon: "🚀",
    description:
      "Turn your AI vision into a revenue-generating product with lightning-fast streaming UI/UX, multi-tenant billing, real-time voice interactions, and responsive mobile apps.",
    capabilities: [
      "Real-Time Token Streaming & Voice AI Agents",
      "Next.js 15, React Native, & Tailwind Engineering",
      "Stripe Subscription Tiers & Token Metering",
      "Global Edge Deployment & Observability",
    ],
    tech: ["Next.js", "React Native", "FastAPI", "Stripe"],
  },
];

export default function AIServicesGrid({ onOpenStrategyModal }) {
  return (
    <div className="py-16 md:py-24 relative overflow-hidden">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-mainColor/10 dark:bg-mainColor/20 border border-mainColor/30 text-mainColor dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
          <span className="w-2 h-2 rounded-full bg-mainColor animate-pulse" />
          Enterprise AI Solutions & Capabilities
        </div>
        <Title title="End-to-End AI Engineering for Modern Enterprises" className="text-center" />
        <p className="text-gray-600 dark:text-gray-400 mt-3 text-base md:text-lg">
          We combine cutting-edge foundation models with robust enterprise software engineering to deliver secure, scalable, and revenue-generating AI solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
        {aiServices.map((service, idx) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-7 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            <BorderBeam size={220} duration={16} delay={idx * 2} />

            <div>
              {/* Header Badge & Icon */}
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-mainColor/10 to-indigo-500/10 dark:from-mainColor/20 dark:to-indigo-500/20 border border-mainColor/20 dark:border-gray-700 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <span
                  className={`text-[11px] font-bold px-3 py-1 rounded-full text-white bg-gradient-to-r ${service.badgeColor} shadow-sm`}
                >
                  {service.badge}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2.5 group-hover:text-mainColor dark:group-hover:text-emerald-400 transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
                {service.description}
              </p>

              {/* Capabilities List */}
              <div className="space-y-2 mb-6">
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Key Capabilities:
                </div>
                <ul className="space-y-1.5">
                  {service.capabilities.map((cap, cIdx) => (
                    <li key={cIdx} className="text-xs text-gray-700 dark:text-gray-300 flex items-start gap-2">
                      <span className="text-mainColor font-bold mt-0.5">✓</span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tech Badges & CTA */}
            <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
              <div className="flex flex-wrap gap-1.5 mb-4">
                {service.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-[11px] font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <button
                onClick={() => {
                  if (onOpenStrategyModal) onOpenStrategyModal(service.title);
                }}
                className="w-full py-2.5 px-4 rounded-xl font-bold text-xs text-indigo-700 dark:text-emerald-400 bg-indigo-50 dark:bg-emerald-950/40 hover:bg-mainColor hover:text-white dark:hover:bg-mainColor dark:hover:text-white transition-all duration-300 flex items-center justify-center gap-1.5 border border-indigo-100 dark:border-emerald-800/40"
              >
                <span>Consult on {service.title.split("&")[0].split("(")[0].trim()}</span>
                <span>→</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
