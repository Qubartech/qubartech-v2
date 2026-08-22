"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

export default function FooterSubscribe() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setLoading(true);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail("");
      }
    } catch {
      // Ignore error for quick subscribe
    } finally {
      setLoading(false);
    }
  };

  if (subscribed) {
    return (
      <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>Subscribed successfully! 🎉</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div className="relative flex items-center">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address..."
          required
          disabled={loading}
          className="w-full px-3.5 py-2.5 pr-10 text-xs rounded-xl bg-white/10 dark:bg-gray-800/80 border border-white/15 dark:border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-mainColor"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label="Subscribe"
          className="absolute right-1.5 p-1.5 rounded-lg bg-mainColor hover:bg-mainColor/90 text-white transition disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <ArrowRight className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
      <p className="text-[10px] text-gray-400">Zero spam. Unsubscribe anytime.</p>
    </form>
  );
}
