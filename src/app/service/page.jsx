import Faq from "@/components/faq";
import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import Service from "@/components/service/service";
import AIServicesGrid from "@/components/ai/AIServicesGrid";
import Link from "next/link";
import React from "react";

export const metadata = {
  title: "Enterprise AI & Software Engineering Services - Qubartech",
  description:
    "Explore our full-spectrum AI and software development services: Autonomous Agents, Enterprise RAG, Custom LLM fine-tuning, web development, and mobile apps.",
  alternates: {
    canonical: "https://qubartech.com/service",
  },
  openGraph: {
    title: "Services & Capabilities - Qubartech",
    description: "Enterprise AI Solutions, web, mobile, and custom software development services",
    url: "https://qubartech.com/service",
    type: "website",
  },
};

export default function OurServicePage() {
  return (
    <>
      <PageTitle title="Services" />
      <PageHeader
        title="Our Services & AI Capabilities"
        des="From autonomous AI agent swarms and enterprise RAG systems to high-performance cloud web & mobile engineering."
      />
      <PageLayout>
        <div className="pt-6 space-y-12 md:space-y-16">
          {/* AI Banner */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-mainColor/15 via-indigo-500/15 to-purple-500/15 border border-mainColor/30 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-mainColor text-white uppercase tracking-wider">
                Featured
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mt-2">
                Explore Dedicated Enterprise AI Solutions
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1 max-w-xl">
                Looking for autonomous workflows, custom model fine-tuning, or private knowledge bases? Explore our specialized AI Solutions hub.
              </p>
            </div>
            <Link
              href="/ai-solutions"
              className="px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-mainColor to-indigo-600 hover:shadow-lg transition-all flex-shrink-0"
            >
              View AI Solutions Hub →
            </Link>
          </div>

          <AIServicesGrid />
          <Service />
          <Faq />
        </div>
      </PageLayout>
    </>
  );
}
