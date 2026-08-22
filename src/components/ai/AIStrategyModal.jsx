"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import swal from "sweetalert";

export default function AIStrategyModal({ isOpen, onClose, defaultTopic = "" }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: defaultTopic || "Autonomous AI Agents",
    budgetRange: "$5k - $15k",
    timeline: "1 - 2 Months",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from_name: formData.name,
          email: formData.email,
          subject: `[AI Strategy Consultation] ${formData.projectType} - ${formData.company || "Direct Lead"}`,
          message: `Company: ${formData.company || "N/A"}\nProject Focus: ${formData.projectType}\nBudget Range: ${formData.budgetRange}\nDesired Timeline: ${formData.timeline}\n\nProject Details:\n${formData.description}`,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to submit request.");
      }

      await swal({
        title: "AI Strategy Session Booked! 🚀",
        text: "Thank you! Our Principal AI Solutions Architect will review your requirements and reach out within 1 business day with your tailored AI blueprint.",
        icon: "success",
        button: "Great!",
      });

      onClose();
    } catch (err) {
      await swal({
        title: "Could Not Send Request",
        text: err.message || "Something went wrong. Please try again or reach out directly to info@qubartech.com",
        icon: "error",
        button: "Close",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative w-full max-w-2xl bg-white dark:bg-[#0f172a] rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 dark:border-gray-800 text-gray-900 dark:text-white my-8 max-h-[90vh] overflow-y-auto"
        >
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-mainColor/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-700 dark:hover:text-white rounded-full bg-gray-100 dark:bg-gray-800 transition"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Header */}
          <div className="text-left mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mainColor/10 border border-mainColor/30 text-mainColor text-xs font-semibold uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-mainColor animate-pulse" />
              Free 30-Min Founder-to-Founder AI Call
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Launch Your Next AI Product with{" "}
              <span className="bg-gradient-to-r from-mainColor via-indigo-400 to-purple-500 bg-clip-text text-transparent">
                Agile AI Sprints
              </span>
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Speak directly with our founding AI architects. Receive an actionable feasibility breakdown, tech stack plan, and rapid MVP launch schedule.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/80 text-sm focus:ring-2 focus:ring-mainColor focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Work Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="sarah@company.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/80 text-sm focus:ring-2 focus:ring-mainColor focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Company / Organization
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. FinTech Global"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/80 text-sm focus:ring-2 focus:ring-mainColor focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  AI Solution Focus *
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/80 text-sm focus:ring-2 focus:ring-mainColor focus:outline-none"
                >
                  <option value="Autonomous AI Agents">Autonomous AI Agents & Workflows</option>
                  <option value="Enterprise RAG & Search">Enterprise RAG & Private Knowledge</option>
                  <option value="Custom LLM Fine-Tuning">Custom LLM Fine-Tuning & Private AI</option>
                  <option value="Predictive Machine Learning">Predictive ML & Deep Learning</option>
                  <option value="Computer Vision & OCR">Computer Vision & Document OCR</option>
                  <option value="Full-Stack AI Web/Mobile App">Full-Stack AI SaaS Application</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Budget Target
                </label>
                <select
                  name="budgetRange"
                  value={formData.budgetRange}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/80 text-sm focus:ring-2 focus:ring-mainColor focus:outline-none"
                >
                  <option value="Under $5k (PoC / Quick MVP)">Under $5k (PoC / Quick MVP)</option>
                  <option value="$5k - $15k (Standard AI Solution)">$5k - $15k (Standard AI Solution)</option>
                  <option value="$15k - $40k (Enterprise AI System)">$15k - $40k (Enterprise AI System)</option>
                  <option value="$40k+ (Custom High-Scale Platform)">$40k+ (Custom High-Scale Platform)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Target Launch Timeline
                </label>
                <select
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/80 text-sm focus:ring-2 focus:ring-mainColor focus:outline-none"
                >
                  <option value="Immediate (1-3 weeks)">Immediate (1-3 weeks)</option>
                  <option value="1 - 2 Months">1 - 2 Months</option>
                  <option value="3 - 6 Months">3 - 6 Months</option>
                  <option value="Exploring Feasibility">Exploring Feasibility</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                Tell us about your project or core challenge *
              </label>
              <textarea
                name="description"
                required
                rows={3}
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe what workflow or product you want to enhance with AI..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/80 text-sm focus:ring-2 focus:ring-mainColor focus:outline-none resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-mainColor via-indigo-500 to-purple-600 hover:shadow-xl transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 group"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Connecting with AI Architects...
                  </>
                ) : (
                  <>
                    <span>Book AI Strategy Session & Get Free Blueprint</span>
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </>
                )}
              </button>
              <p className="text-center text-[11px] text-gray-500 dark:text-gray-400 mt-2">
                🔒 100% Confidential. NDA signed on request. Zero data sharing.
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
