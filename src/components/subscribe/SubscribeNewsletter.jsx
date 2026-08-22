"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import BorderBeam from "@/components/magicui/border-beam";
import { Mail, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Loader2 } from "lucide-react";

export default function SubscribeNewsletter({ className = "" }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("idle"); // 'idle' | 'success' | 'error'
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setStatus("idle");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        setMessage(data.message || "Thank you for subscribing! 🎉");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.message || "Failed to subscribe. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("An unexpected error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`relative my-12 md:my-20 ${className}`}>
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[280px] bg-mainColor/15 dark:bg-mainColor/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative rounded-3xl bg-gradient-to-b from-white via-slate-50 to-white dark:from-gray-900 dark:via-[#0c1427] dark:to-gray-900 border border-gray-200/80 dark:border-gray-800 p-8 sm:p-12 lg:p-14 shadow-2xl overflow-hidden max-w-5xl mx-auto"
      >
        <BorderBeam size={260} duration={16} delay={0} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Heading & Copy */}
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-mainColor/10 dark:bg-mainColor/20 border border-mainColor/30 text-mainColor dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Stay Ahead of the AI Curve</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
              Get Exclusive Tech Insights & Product Releases
            </h3>

            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl">
              Subscribe to the Qubartech newsletter for deep dives on Autonomous AI Agents, Enterprise RAG architectures, Next.js engineering, and early product access.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 text-xs text-gray-500 dark:text-gray-400 font-medium">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-mainColor dark:text-emerald-400" />
                <span>Zero spam, ever</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-mainColor dark:text-emerald-400" />
                <span>Bi-weekly curated tech digest</span>
              </span>
            </div>
          </div>

          {/* Right Column: Form Container */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {status === "success" ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-6 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/40 border border-emerald-500/30 text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-500 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">You're on the list!</h4>
                <p className="text-xs text-gray-600 dark:text-gray-300">{message}</p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="text-xs font-semibold text-mainColor hover:underline pt-1"
                >
                  Subscribe another email
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email address..."
                    required
                    disabled={loading}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-mainColor text-sm shadow-sm transition-all"
                  />
                </div>

                {status === "error" && (
                  <p className="text-xs text-red-500 dark:text-red-400 font-medium pl-1">{message}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-mainColor via-indigo-600 to-purple-600 hover:from-mainColor/90 hover:to-purple-600/90 shadow-lg shadow-mainColor/25 hover:shadow-xl hover:shadow-mainColor/35 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                  ) : (
                    <>
                      <span>Subscribe to Newsletter</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-gray-400 dark:text-gray-500 text-center">
                  By subscribing, you agree to our{" "}
                  <a href="/privacy" className="underline hover:text-mainColor">
                    Privacy Policy
                  </a>
                  . Unsubscribe at any time.
                </p>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
