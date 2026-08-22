"use client";
import React from "react";
import { motion } from "framer-motion";
import Title from "@/components/title";

const techCategories = [
  {
    category: "Foundation Models & LLMs",
    items: [
      { name: "OpenAI GPT-4o", tag: "Multimodal" },
      { name: "Anthropic Claude 3.5 Sonnet", tag: "Reasoning" },
      { name: "Google Gemini 2.0", tag: "Long Context" },
      { name: "DeepSeek-V3 / R1", tag: "Open Weights" },
      { name: "Meta Llama 3.3", tag: "Private AI" },
      { name: "Mistral Large", tag: "High Efficiency" },
    ],
  },
  {
    category: "Orchestration & Agent Frameworks",
    items: [
      { name: "LangGraph", tag: "Multi-Agent State" },
      { name: "CrewAI", tag: "Autonomous Teams" },
      { name: "LlamaIndex", tag: "RAG & Knowledge" },
      { name: "LangChain", tag: "LLM Chains" },
      { name: "AutoGen", tag: "Conversational Agents" },
      { name: "DSPy", tag: "Prompt Programming" },
    ],
  },
  {
    category: "Vector Databases & Search",
    items: [
      { name: "Pinecone", tag: "Serverless Vector" },
      { name: "Qdrant", tag: "High Performance" },
      { name: "PGVector", tag: "PostgreSQL Native" },
      { name: "Weaviate", tag: "Hybrid Search" },
      { name: "Milvus", tag: "Billion-Scale" },
      { name: "Cohere Rerank", tag: "Context Precision" },
    ],
  },
  {
    category: "Inference & Engineering Stack",
    items: [
      { name: "vLLM", tag: "High-Throughput Serving" },
      { name: "PyTorch", tag: "Deep Learning" },
      { name: "Hugging Face", tag: "Model Hub" },
      { name: "Next.js 15", tag: "Streaming UI" },
      { name: "Python FastAPI", tag: "Async Backends" },
      { name: "Docker & K8s", tag: "Private Cloud" },
    ],
  },
];

export default function AITechStack() {
  return (
    <div className="py-16 md:py-20 relative overflow-hidden">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-4">
          <span>⚡ State-of-the-Art Ecosystem</span>
        </div>
        <Title title="Our Enterprise AI Technology Stack" className="text-center" />
        <p className="text-gray-600 dark:text-gray-400 mt-3 text-base md:text-lg">
          We build on the world&apos;s most reliable foundation models, high-performance vector databases, and production-hardened orchestration frameworks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {techCategories.map((group, gIdx) => (
          <motion.div
            key={gIdx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: gIdx * 0.1 }}
            className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-lg flex flex-col justify-between"
          >
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4 pb-2 border-b border-gray-100 dark:border-gray-800 text-mainColor dark:text-emerald-400">
                {group.category}
              </h4>
              <div className="space-y-2.5">
                {group.items.map((item, iIdx) => (
                  <div
                    key={iIdx}
                    className="p-2.5 rounded-xl bg-gray-50/80 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between hover:border-mainColor/50 transition-colors"
                  >
                    <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">
                      {item.name}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white dark:bg-gray-700 text-gray-500 dark:text-gray-300 font-medium border border-gray-200 dark:border-gray-600">
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/60 text-[11px] text-gray-400 dark:text-gray-500 text-center">
              SOC2 & HIPAA Ready Architecture
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
