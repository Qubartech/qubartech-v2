"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BorderBeam from "@/components/magicui/border-beam";

const sampleLogs = [
  { time: "09:42:01", tag: "SYS", text: "Initializing Autonomous Multi-Agent Swarm (4 Nodes)...", color: "text-blue-400" },
  { time: "09:42:02", tag: "RAG", text: "Connected to Pinecone Vector Index (50M Embeddings)", color: "text-emerald-400" },
  { time: "09:42:03", tag: "SEC", text: "Enforcing SOC2 Zero-Retention API Gateway & PII Redaction", color: "text-purple-400" },
  { time: "09:42:04", tag: "AGENT", text: "Orchestrator dispatched sub-task: Feature Gap & Financial Audit", color: "text-amber-400" },
  { time: "09:42:05", tag: "LLM", text: "Claude 3.5 Sonnet + Llama 3.3 hybrid reasoning active (14ms latency)", color: "text-cyan-400" },
  { time: "09:42:06", tag: "EVAL", text: "Grounding confidence verified: 99.8% with zero hallucinations", color: "text-emerald-400" },
  { time: "09:42:07", tag: "SYNC", text: "Deliverable deployed to Enterprise CRM & Webhook Pipeline", color: "text-emerald-300 font-bold" },
];

export default function AIHeroVisual() {
  const [activeTab, setActiveTab] = useState("graph"); // "graph" | "terminal" | "metrics"
  const [currentLogIndex, setCurrentLogIndex] = useState(3);
  const [tokensCount, setTokensCount] = useState(14820);
  const [activeAgentIndex, setActiveAgentIndex] = useState(0);

  // Rotate logs
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLogIndex((prev) => (prev < sampleLogs.length ? prev + 1 : 2));
      setTokensCount((prev) => prev + Math.floor(Math.random() * 85) + 30);
      setActiveAgentIndex((prev) => (prev + 1) % 4);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const agents = [
    { name: "Planner Agent", role: "State Machine", icon: "🎯", color: "from-blue-500 to-indigo-600" },
    { name: "RAG Retriever", role: "Hybrid Vector DB", icon: "🔍", color: "from-emerald-500 to-teal-600" },
    { name: "Reasoning LLM", role: "Claude / Llama 3", icon: "🧠", color: "from-purple-500 to-pink-600" },
    { name: "Security Guard", role: "Zero-Leakage RBAC", icon: "🛡️", color: "from-amber-500 to-orange-600" },
  ];

  return (
    <div className="relative w-full rounded-3xl bg-[#090e1a] border border-gray-800 shadow-2xl p-4 sm:p-5 text-white overflow-hidden font-mono select-none">
      <BorderBeam size={300} duration={12} delay={0} />

      {/* Ambient Neural Glow */}
      <div className="absolute -top-10 -right-10 w-48 h-48 bg-mainColor/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

      {/* Window Top Bar */}
      <div className="relative z-10 flex items-center justify-between pb-3 mb-3 border-b border-gray-800/80">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
          </div>
          <span className="text-[11px] text-gray-400 ml-2 font-sans font-medium flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            qubar-ai-cluster-h100.prod
          </span>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-1 bg-gray-900/90 p-0.5 rounded-lg border border-gray-800 text-[10px] font-sans">
          <button
            onClick={() => setActiveTab("graph")}
            className={`px-2 py-1 rounded-md transition ${
              activeTab === "graph" ? "bg-mainColor text-white font-bold" : "text-gray-400 hover:text-white"
            }`}
          >
            Neural Graph
          </button>
          <button
            onClick={() => setActiveTab("terminal")}
            className={`px-2 py-1 rounded-md transition ${
              activeTab === "terminal" ? "bg-mainColor text-white font-bold" : "text-gray-400 hover:text-white"
            }`}
          >
            Live Logs
          </button>
          <button
            onClick={() => setActiveTab("metrics")}
            className={`px-2 py-1 rounded-md transition ${
              activeTab === "metrics" ? "bg-mainColor text-white font-bold" : "text-gray-400 hover:text-white"
            }`}
          >
            Telemetry
          </button>
        </div>
      </div>

      {/* Main Screen Body */}
      <div className="relative z-10 min-h-[280px] sm:min-h-[300px] flex flex-col justify-between">
        {/* VIEW 1: NEURAL AGENT GRAPH */}
        {activeTab === "graph" && (
          <div className="space-y-3 py-1">
            {/* Top Stat Row */}
            <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-sans">
              <div className="p-2 rounded-xl bg-gray-900/80 border border-gray-800">
                <div className="text-gray-400">Throughput</div>
                <div className="text-emerald-400 font-bold font-mono text-xs sm:text-sm mt-0.5">
                  1,840 t/s
                </div>
              </div>
              <div className="p-2 rounded-xl bg-gray-900/80 border border-gray-800">
                <div className="text-gray-400">Inference Latency</div>
                <div className="text-indigo-400 font-bold font-mono text-xs sm:text-sm mt-0.5">
                  14.2 ms
                </div>
              </div>
              <div className="p-2 rounded-xl bg-gray-900/80 border border-gray-800">
                <div className="text-gray-400">Total Tokens Processed</div>
                <div className="text-purple-400 font-bold font-mono text-xs sm:text-sm mt-0.5">
                  {tokensCount.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Neural Nodes Grid */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              {agents.map((ag, idx) => (
                <motion.div
                  key={idx}
                  animate={{
                    borderColor: activeAgentIndex === idx ? "#04ba90" : "rgba(55, 65, 81, 0.6)",
                    backgroundColor: activeAgentIndex === idx ? "rgba(4, 186, 144, 0.1)" : "rgba(17, 24, 39, 0.7)",
                  }}
                  transition={{ duration: 0.3 }}
                  className="p-3 rounded-2xl border transition-all relative overflow-hidden group"
                >
                  {activeAgentIndex === idx && (
                    <span className="absolute top-2 right-2 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                  )}

                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-xl bg-gradient-to-br ${ag.color} flex items-center justify-center text-sm shadow-md flex-shrink-0`}
                    >
                      {ag.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold font-sans text-gray-100 truncate">
                        {ag.name}
                      </div>
                      <div className="text-[10px] text-gray-400 truncate">{ag.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Connecting Pulse Line */}
            <div className="p-2.5 rounded-xl bg-gray-950/80 border border-gray-800 flex items-center justify-between text-[11px] font-sans">
              <span className="flex items-center gap-1.5 text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Swarm State:
              </span>
              <span className="text-emerald-400 font-bold font-mono">
                {agents[activeAgentIndex].name} Executing Tool Call...
              </span>
            </div>
          </div>
        )}

        {/* VIEW 2: LIVE TERMINAL LOGS */}
        {activeTab === "terminal" && (
          <div className="p-3 rounded-2xl bg-gray-950 border border-gray-800 text-[11px] leading-relaxed space-y-1.5 min-h-[220px] max-h-[230px] overflow-y-auto font-mono">
            {sampleLogs.slice(0, currentLogIndex).map((log, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-start gap-2"
              >
                <span className="text-gray-500 text-[10px] flex-shrink-0">[{log.time}]</span>
                <span className="text-[10px] font-bold px-1 rounded bg-gray-900 border border-gray-800 text-gray-400 flex-shrink-0">
                  {log.tag}
                </span>
                <span className={`${log.color} leading-snug`}>{log.text}</span>
              </motion.div>
            ))}
            <div className="flex items-center gap-1 text-emerald-400 text-xs animate-pulse pt-1">
              <span>_</span>
            </div>
          </div>
        )}

        {/* VIEW 3: TELEMETRY & SECURITY MATRIX */}
        {activeTab === "metrics" && (
          <div className="space-y-2.5 py-1 font-sans text-xs">
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-gray-400">Zero-Hallucination Grounding Precision</span>
                  <span className="text-emerald-400 font-bold font-mono">99.8%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div className="w-[99.8%] h-full bg-gradient-to-r from-mainColor to-emerald-400 rounded-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-gray-400">Vector Hybrid Index Recall (Pinecone)</span>
                  <span className="text-indigo-400 font-bold font-mono">98.4%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div className="w-[98.4%] h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-gray-400">Private Cloud SOC2 & PII Isolation</span>
                  <span className="text-purple-400 font-bold font-mono">100% Enforced</span>
                </div>
                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div className="w-[100%] h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-gray-900/80 border border-gray-800 text-[11px] text-gray-300 flex items-center justify-between">
              <span>Security Guarantee:</span>
              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 font-bold text-[10px] border border-emerald-800">
                Zero Training Data Retention
              </span>
            </div>
          </div>
        )}

        {/* Bottom Floating Status Bar */}
        <div className="mt-3 p-2.5 rounded-2xl bg-gray-900/90 border border-gray-800 flex items-center justify-between text-xs font-sans">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-mainColor to-indigo-600 flex items-center justify-center text-sm shadow-inner">
              🤖
            </div>
            <div>
              <div className="font-bold text-gray-100 text-xs flex items-center gap-1.5">
                <span>Autonomous AI Core Active</span>
              </div>
              <div className="text-[10px] text-emerald-400 font-medium">
                LangGraph • Llama 3.3 • Pinecone RAG
              </div>
            </div>
          </div>

          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-bold text-[10px] border border-emerald-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </span>
        </div>
      </div>
    </div>
  );
}
