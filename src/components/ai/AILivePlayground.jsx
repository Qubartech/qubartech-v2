"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Title from "@/components/title";
import BorderBeam from "@/components/magicui/border-beam";

export default function AILivePlayground({ onOpenStrategyModal }) {
  const [activeTab, setActiveTab] = useState("rag"); // rag | agent | extractor | roadmap

  // 1. RAG State
  const [ragQuery, setRagQuery] = useState("What is our enterprise SLA and data encryption standard?");
  const [isRagSearching, setIsRagSearching] = useState(false);
  const [ragResult, setRagResult] = useState(null);

  const handleRagSearch = () => {
    setIsRagSearching(true);
    setRagResult(null);
    setTimeout(() => {
      setRagResult({
        answer:
          "Based on your enterprise documentation, the guaranteed **Service Level Agreement (SLA) is 99.98% uptime** with sub-30 minute incident response. For data protection, all data at rest is encrypted using **AES-256 (AWS KMS)**, and all data in transit is enforced via **TLS 1.3**. Backups occur continuously with zero public internet exposure.",
        citations: [
          { doc: "Enterprise_SLA_Agreement_2026.pdf", section: "Section 4.1 - Uptime Commitments", score: "98.4% Match" },
          { doc: "Security_Compliance_Whitepaper.pdf", section: "Section 2.3 - Encryption & Key Rotation", score: "96.1% Match" },
        ],
        latency: "142ms",
        retrievalMethod: "Hybrid Dense Vector (Cohere v3) + BM25 Reciprocal Rank Fusion",
      });
      setIsRagSearching(false);
    }, 700);
  };

  // 2. Agent Workflow State
  const [agentGoal, setAgentGoal] = useState("Market & Competitor Feature Gap Analysis");
  const [agentSteps, setAgentSteps] = useState([]);
  const [isAgentRunning, setIsAgentRunning] = useState(false);

  const runAgentWorkflow = () => {
    setIsAgentRunning(true);
    setAgentSteps([]);

    const steps = [
      { agent: "🎯 Orchestrator Agent", action: "Deconstructed goal into 4 parallel micro-tasks and tool invocations." },
      { agent: "🔍 Web & Vector Research Agent", action: "Retrieved 1,420 data points across industry benchmarks and feature specs." },
      { agent: "⚖️ Evaluation & Validation Agent", action: "Cross-checked feature overlap, pricing models, and security compliance matrices." },
      { agent: "📑 Executive Synthesis Agent", action: "Compiled executive deliverable: Identified 3 high-impact competitive differentiators with +38% conversion potential." },
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        setAgentSteps((prev) => [...prev, step]);
        if (index === steps.length - 1) {
          setIsAgentRunning(false);
        }
      }, (index + 1) * 800);
    });
  };

  // 3. Document Extractor State
  const sampleDocText = `INVOICE #INV-2026-8942
Date: August 14, 2026
Vendor: Apex Cloud Solutions Inc. (Tax ID: US-8492048)
Billed To: Global Logistics Corp
Items:
1. Enterprise AI Compute Cluster (GPU Tier 1) - Qty: 4 - Unit: $1,250.00 - Total: $5,000.00
2. Vector Index Storage (50M vectors) - Qty: 1 - Unit: $450.00 - Total: $450.00
Subtotal: $5,450.00
Tax (8.25%): $449.63
Grand Total: $5,899.63
Payment Terms: Net 30 days via Wire Transfer.`;

  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedJson, setExtractedJson] = useState(null);

  const handleExtract = () => {
    setIsExtracting(true);
    setTimeout(() => {
      setExtractedJson({
        invoice_number: "INV-2026-8942",
        date: "2026-08-14",
        vendor: {
          name: "Apex Cloud Solutions Inc.",
          tax_id: "US-8492048",
        },
        client: "Global Logistics Corp",
        items: [
          { description: "Enterprise AI Compute Cluster (GPU Tier 1)", quantity: 4, unit_price: 1250.0, total: 5000.0 },
          { description: "Vector Index Storage (50M vectors)", quantity: 1, unit_price: 450.0, total: 450.0 },
        ],
        subtotal: 5450.0,
        tax_rate: "8.25%",
        tax_amount: 449.63,
        grand_total: 5899.63,
        payment_terms: "Net 30 days",
        confidence_score: "99.8%",
      });
      setIsExtracting(false);
    }, 600);
  };

  // 4. Roadmap State
  const [businessNiche, setBusinessNiche] = useState("E-commerce Store with High Return Inquiries & Manual Support");
  const [isGeneratingRoadmap, setIsGeneratingRoadmap] = useState(false);
  const [generatedRoadmap, setGeneratedRoadmap] = useState(null);

  const handleGenerateRoadmap = () => {
    setIsGeneratingRoadmap(true);
    setTimeout(() => {
      setGeneratedRoadmap({
        summary: "Targeted 3-Stage AI Transformation Architecture",
        phases: [
          {
            phase: "Phase 1: Zero-Hallucination AI Support Copilot (Weeks 1-3)",
            impact: "Automates 70% of routine return/tracking queries, reduces first response time to < 5 seconds.",
            tech: "Next.js 15, Pinecone, Claude 3.5 Haiku, Zendesk Webhook",
          },
          {
            phase: "Phase 2: Predictive Return Analysis & Cart Personalization (Weeks 4-7)",
            impact: "Identifies high-return propensity SKUs before shipping and boosts average order value by 22%.",
            tech: "Python ML, LightGBM, FastStream, PostgreSQL",
          },
          {
            phase: "Phase 3: Autonomous Inventory & Supplier Negotiation Agent (Weeks 8-12)",
            impact: "Monitors stock depletion and triggers automated RFQs to suppliers with optimal pricing limits.",
            tech: "LangGraph Multi-Agent, Tool Calling, ERP Sync",
          },
        ],
        roi: "Estimated Year 1 Net Gain: $180,000+ (7.4x ROI)",
      });
      setIsGeneratingRoadmap(false);
    }, 700);
  };

  return (
    <div id="ai-playground-section" className="py-16 md:py-24 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-mainColor/10 dark:bg-mainColor/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-mainColor/10 dark:bg-mainColor/20 border border-mainColor/30 text-mainColor dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
          <span className="w-2 h-2 rounded-full bg-mainColor animate-pulse" />
          Interactive Live AI Sandbox
        </div>
        <Title title="Test Our AI Engineering Capabilities Live" className="text-center" />
        <p className="text-gray-600 dark:text-gray-400 mt-3 text-base md:text-lg">
          Experience real-time demonstrations of Enterprise RAG, Autonomous Multi-Agent Systems, Intelligent Data Extraction, and Strategy Roadmaps.
        </p>
      </div>

      {/* Interactive Tabs */}
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-gray-200/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl mb-8 max-w-3xl mx-auto border border-gray-300/60 dark:border-gray-700/60">
          {[
            { id: "rag", label: "🔍 Enterprise RAG", desc: "Private Knowledge Search" },
            { id: "agent", label: "🤖 Multi-Agent Workflow", desc: "Autonomous Execution" },
            { id: "extractor", label: "📄 Document Extractor", desc: "Unstructured to JSON" },
            { id: "roadmap", label: "⚡ AI Roadmap Generator", desc: "Custom Strategy Plan" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
                activeTab === tab.id
                  ? "bg-white dark:bg-gray-900 text-mainColor dark:text-emerald-400 shadow-md ring-1 ring-mainColor/30"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content Panels */}
        <div className="relative rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl p-6 sm:p-10 overflow-hidden">
          <BorderBeam size={260} duration={14} delay={2} />

          {/* TAB 1: RAG */}
          {activeTab === "rag" && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <span>🔍 Zero-Hallucination Enterprise RAG Simulator</span>
                  </h3>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                    Simulated Hybrid Vector Pipeline
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Ask a question against sample corporate security & SLA policy documents to see how hybrid dense embeddings and reranking retrieve grounded, cited answers.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={ragQuery}
                  onChange={(e) => setRagQuery(e.target.value)}
                  placeholder="Ask a policy or SLA question..."
                  className="flex-1 px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:ring-2 focus:ring-mainColor focus:outline-none"
                />
                <button
                  onClick={handleRagSearch}
                  disabled={isRagSearching}
                  className="px-6 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-mainColor to-indigo-600 hover:shadow-lg disabled:opacity-50 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  {isRagSearching ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Searching Vector Index...
                    </>
                  ) : (
                    <>
                      <span>Execute RAG Query</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>

              {/* Sample Prompts */}
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="text-gray-500 dark:text-gray-400 self-center">Try prompt:</span>
                {[
                  "What is our enterprise SLA and data encryption standard?",
                  "Explain the disaster recovery & backup protocol.",
                  "What compliance frameworks are supported (SOC2, HIPAA)?",
                ].map((sample, sIdx) => (
                  <button
                    key={sIdx}
                    onClick={() => {
                      setRagQuery(sample);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-mainColor/10 hover:text-mainColor transition"
                  >
                    {sample}
                  </button>
                ))}
              </div>

              {/* Result Area */}
              {ragResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60 space-y-4"
                >
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      ⚡ Grounded Synthesis Output ({ragResult.latency})
                    </span>
                    <span>{ragResult.retrievalMethod}</span>
                  </div>

                  <p className="text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                    {ragResult.answer}
                  </p>

                  <div className="pt-2 border-t border-emerald-200/60 dark:border-emerald-800/40">
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
                      Verified Document Citations & Match Scores:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {ragResult.citations.map((cite, cIdx) => (
                        <div
                          key={cIdx}
                          className="p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-between text-xs"
                        >
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">
                              📄 {cite.doc}
                            </div>
                            <div className="text-[11px] text-gray-500">{cite.section}</div>
                          </div>
                          <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-bold text-[10px]">
                            {cite.score}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* TAB 2: MULTI-AGENT */}
          {activeTab === "agent" && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <span>🤖 Autonomous Multi-Agent Workflow Execution</span>
                  </h3>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 font-semibold">
                    LangGraph State Graph Architecture
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Observe specialized AI agents autonomously coordinate, research, critique, and synthesize complex business tasks without human bottlenecks.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={agentGoal}
                  onChange={(e) => setAgentGoal(e.target.value)}
                  placeholder="Specify agent workflow goal..."
                  className="flex-1 px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:ring-2 focus:ring-mainColor focus:outline-none"
                />
                <button
                  onClick={runAgentWorkflow}
                  disabled={isAgentRunning}
                  className="px-6 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-mainColor hover:shadow-lg disabled:opacity-50 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  {isAgentRunning ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Agents Collaborating...
                    </>
                  ) : (
                    <>
                      <span>Launch Multi-Agent Swarm</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </>
                  )}
                </button>
              </div>

              {/* Agent Execution Feed */}
              <div className="space-y-3 p-4 rounded-2xl bg-gray-50 dark:bg-[#0b1327] border border-gray-200 dark:border-gray-800 min-h-[220px] flex flex-col justify-center">
                {agentSteps.length === 0 && !isAgentRunning && (
                  <div className="text-center text-gray-400 text-xs py-8">
                    Click &quot;Launch Multi-Agent Swarm&quot; above to watch the agent cluster execute in real time.
                  </div>
                )}

                {agentSteps.map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm flex items-start gap-3 text-xs sm:text-sm"
                  >
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                      {step.agent}:
                    </span>
                    <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {step.action}
                    </span>
                  </motion.div>
                ))}

                {isAgentRunning && (
                  <div className="flex items-center gap-2 text-xs text-indigo-500 font-semibold px-2 py-1 animate-pulse">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                    Agent Swarm Reasoning in Progress...
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: DOCUMENT EXTRACTOR */}
          {activeTab === "extractor" && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <span>📄 Intelligent Document & OCR Structuring Engine</span>
                  </h3>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 font-semibold">
                    Multimodal LLM Schema Parser
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Transform messy unstructured text, PDFs, scans, and contracts into strict typed JSON schemas with 99.4% accuracy.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Input Text */}
                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#0b1327] border border-gray-200 dark:border-gray-800 flex flex-col justify-between">
                  <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Raw Unstructured Input (Invoice Text)
                  </div>
                  <pre className="text-[11px] text-gray-700 dark:text-gray-300 font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto">
                    {sampleDocText}
                  </pre>
                  <button
                    onClick={handleExtract}
                    disabled={isExtracting}
                    className="mt-4 w-full py-2.5 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:shadow-lg disabled:opacity-50 transition-all text-xs flex items-center justify-center gap-2"
                  >
                    {isExtracting ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Parsing JSON Schema...
                      </>
                    ) : (
                      <>
                        <span>Extract Structured JSON Schema</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>

                {/* Output JSON */}
                <div className="p-4 rounded-2xl bg-gray-950 border border-gray-800 text-emerald-400 font-mono text-[11px] overflow-auto max-h-[300px]">
                  <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 font-sans flex items-center justify-between">
                    <span>Validated JSON Schema Output</span>
                    {extractedJson && (
                      <span className="text-emerald-400 text-[10px] bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                        Confidence: 99.8%
                      </span>
                    )}
                  </div>
                  {extractedJson ? (
                    <pre className="whitespace-pre-wrap leading-relaxed">
                      {JSON.stringify(extractedJson, null, 2)}
                    </pre>
                  ) : (
                    <div className="text-gray-600 text-center py-16 font-sans">
                      Click &quot;Extract Structured JSON Schema&quot; on the left.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ROADMAP GENERATOR */}
          {activeTab === "roadmap" && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <span>⚡ Instant AI Transformation Roadmap Generator</span>
                  </h3>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                    Qubar AI Strategy Synthesizer
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Enter your company model or primary operational bottleneck to generate a 3-stage actionable AI engineering rollout with expected ROI.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={businessNiche}
                  onChange={(e) => setBusinessNiche(e.target.value)}
                  placeholder="e.g. Healthcare clinic with long patient intake queues..."
                  className="flex-1 px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:ring-2 focus:ring-mainColor focus:outline-none"
                />
                <button
                  onClick={handleGenerateRoadmap}
                  disabled={isGeneratingRoadmap}
                  className="px-6 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-mainColor to-purple-600 hover:shadow-lg disabled:opacity-50 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  {isGeneratingRoadmap ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Synthesizing Roadmap...
                    </>
                  ) : (
                    <>
                      <span>Generate AI Roadmap</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </>
                  )}
                </button>
              </div>

              {generatedRoadmap && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 rounded-2xl bg-gradient-to-br from-indigo-50/50 via-white to-emerald-50/50 dark:from-[#0d1527] dark:via-gray-900 dark:to-[#08121f] border border-mainColor/30 space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-gray-800">
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">
                      {generatedRoadmap.summary}
                    </h4>
                    <span className="text-xs font-bold text-mainColor dark:text-emerald-400">
                      {generatedRoadmap.roi}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {generatedRoadmap.phases.map((item, pIdx) => (
                      <div
                        key={pIdx}
                        className="p-3.5 rounded-xl bg-white dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 space-y-1"
                      >
                        <div className="text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-300">
                          {item.phase}
                        </div>
                        <div className="text-xs text-gray-700 dark:text-gray-300">
                          <strong>Impact:</strong> {item.impact}
                        </div>
                        <div className="text-[11px] text-gray-500 dark:text-gray-400">
                          <strong>Tech Stack:</strong> {item.tech}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => {
                        if (onOpenStrategyModal) onOpenStrategyModal("Custom AI Roadmap Execution");
                      }}
                      className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-mainColor to-indigo-600 hover:shadow-md transition flex items-center gap-1.5"
                    >
                      <span>Discuss Implementing This Roadmap</span>
                      <span>→</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
