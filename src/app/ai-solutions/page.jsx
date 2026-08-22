import React from "react";
import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import AIServicesGrid from "@/components/ai/AIServicesGrid";
import AILivePlayground from "@/components/ai/AILivePlayground";
import AIProjectCalculator from "@/components/ai/AIProjectCalculator";
import AICaseStudies from "@/components/ai/AICaseStudies";
import AITechStack from "@/components/ai/AITechStack";
import HaveQuestion from "@/components/haveQuestion";
import Faq from "@/components/faq";
import Link from "next/link";

export const metadata = {
  title: "AI Startup Solutions & Engineering - Qubartech",
  description:
    "Explore Qubartech's AI Startup Solutions: Autonomous AI Agents, Zero-Hallucination Enterprise RAG, Custom LLM Fine-Tuning, and Rapid AI MVP Engineering.",
  alternates: {
    canonical: "https://qubartech.com/ai-solutions",
  },
  openGraph: {
    title: "AI Startup Solutions & Engineering - Qubartech",
    description:
      "Transform your business with custom AI agents, enterprise RAG, and private LLMs built for rapid launch and measurable revenue growth.",
    url: "https://qubartech.com/ai-solutions",
    type: "website",
  },
};

export default function AISolutionsPage() {
  return (
    <>
      <PageTitle title="AI Solutions & Engineering" />
      <PageHeader
        title="Next-Gen AI Solutions & Engineering"
        des="We are an agile AI engineering startup. From autonomous multi-agent workflows to zero-hallucination enterprise RAG and private LLMs — we move fast to build and deploy production AI systems."
      />

      <PageLayout>
        <div className="pt-6 space-y-12 md:space-y-16">
          {/* Startup Sprint Callout Banner */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-mainColor/15 via-indigo-500/15 to-purple-500/15 border border-mainColor/30 text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mainColor/20 text-mainColor dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
              ⚡ 0 → 1 Rapid Launchpad
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
              Launch Your Production AI MVP in 2 to 4 Weeks
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-2 max-w-2xl mx-auto">
              Zero agency fluff and zero legacy tech debt. Partner directly with hands-on AI architects and founders to build scalable, secure, and revenue-generating intelligent systems.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-mainColor to-indigo-600 hover:shadow-lg transition-all"
              >
                Schedule Free AI Discovery Session
              </Link>
            </div>
          </div>

          <AIServicesGrid />
          <AILivePlayground />
          <AIProjectCalculator />
          <AICaseStudies />
          <AITechStack />
          <HaveQuestion />
          <Faq />
        </div>
      </PageLayout>
    </>
  );
}
