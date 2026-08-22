import React from "react";
import Link from "next/link";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import BorderBeam from "@/components/magicui/border-beam";
import {
  FileText,
  ShieldAlert,
  Scale,
  Code2,
  CheckCircle2,
  Lock,
  ArrowRight,
  Handshake,
} from "lucide-react";

export const metadata = {
  title: "Terms of Service | Qubartech - AI & Software Engineering",
  description:
    "Terms of service, engineering deliverables, intellectual property transfer, and engagement guidelines for Qubartech software development.",
  alternates: {
    canonical: "https://qubartech.com/terms",
  },
};

const termsHighlights = [
  {
    icon: <Code2 className="w-5 h-5 text-mainColor dark:text-emerald-400" />,
    title: "100% IP Ownership Transfer",
    desc: "All source code, designs, and assets transfer entirely to the client upon milestone settlement.",
  },
  {
    icon: <Handshake className="w-5 h-5 text-mainColor dark:text-emerald-400" />,
    title: "Strict Confidentiality & NDA",
    desc: "Every partnership is protected by non-disclosure covenants safeguarding your business model.",
  },
  {
    icon: <Scale className="w-5 h-5 text-mainColor dark:text-emerald-400" />,
    title: "Transparent SOW Milestones",
    desc: "Projects are governed by clear sprint deliverables, acceptance criteria, and change management.",
  },
];

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#070b14] text-gray-900 dark:text-white pb-24">
      <PageTitle title="Terms of Service - Qubartech" />

      {/* Hero Header */}
      <div className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20 border-b border-gray-200/80 dark:border-gray-800/80 bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-[#0a0f1d] dark:via-[#080c18] dark:to-[#070b14]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-mainColor/10 dark:bg-mainColor/5 rounded-full blur-[140px] pointer-events-none -z-10" />

        <PageLayout>
          <div className="max-w-4xl mx-auto space-y-5 text-center md:text-left">
            {/* Legal Navigation Tabs */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2">
              <Link
                href="/privacy"
                className="px-3.5 py-1 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="px-3.5 py-1 rounded-full text-xs font-bold bg-mainColor text-white shadow-sm"
              >
                Terms of Service
              </Link>
              <Link
                href="/licensing"
                className="px-3.5 py-1 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              >
                Licensing & IP
              </Link>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-mainColor/10 dark:bg-mainColor/20 border border-mainColor/30 text-mainColor dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Scale className="w-3.5 h-3.5" />
              <span>Commercial Terms & Client Engagements</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
              Terms of Service & Engineering Agreement
            </h1>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed">
              Last updated: June 2026. Please read these terms carefully. By engaging Qubartech for custom software development, AI systems, or advisory, you agree to these commercial terms.
            </p>
          </div>
        </PageLayout>
      </div>

      <PageLayout>
        <div className="max-w-4xl mx-auto mt-12 space-y-12">
          {/* Key Principles 3-Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {termsHighlights.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800 shadow-sm space-y-2"
              >
                <div className="p-2.5 rounded-xl bg-white dark:bg-gray-800 w-fit shadow-xs border border-gray-200/60 dark:border-gray-700/60">
                  {item.icon}
                </div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">{item.title}</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Main Terms Document Card */}
          <div className="relative rounded-3xl bg-white dark:bg-gray-900/90 backdrop-blur-xl border border-gray-200/80 dark:border-gray-800 p-7 sm:p-10 lg:p-14 shadow-2xl space-y-10">
            <BorderBeam size={260} duration={16} delay={0} />

            {/* Section 1 */}
            <section className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-mainColor/10 dark:bg-mainColor/20 text-mainColor dark:text-emerald-400 flex items-center justify-center text-xs font-mono font-bold">
                  01
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                  Agreement to Terms
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                By accessing our website (<a href="https://qubartech.com" className="text-mainColor underline">qubartech.com</a>), purchasing SaaS subscriptions, or executing a custom software development contract with <strong>Qubartech</strong>, you agree to be bound by these Terms of Service.
              </p>
            </section>

            {/* Section 2 */}
            <section className="space-y-3 pt-6 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-mainColor/10 dark:bg-mainColor/20 text-mainColor dark:text-emerald-400 flex items-center justify-center text-xs font-mono font-bold">
                  02
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                  Intellectual Property & Code Ownership
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                All bespoke source code, database architectures, user interface assets, and custom AI agent pipelines authored for custom client projects become the exclusive intellectual property of the client upon settlement of the corresponding invoice or milestone.
              </p>
            </section>

            {/* Section 3 */}
            <section className="space-y-3 pt-6 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-mainColor/10 dark:bg-mainColor/20 text-mainColor dark:text-emerald-400 flex items-center justify-center text-xs font-mono font-bold">
                  03
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                  Project Milestones & Change Management
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                Each engagement is governed by a mutually agreed Statement of Work (SOW) defining sprint deliverables, architecture criteria, and review periods. Modifications in scope are managed through documented change requests to ensure alignment on budget and timeline adjustments.
              </p>
            </section>

            {/* Section 4 */}
            <section className="space-y-3 pt-6 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-mainColor/10 dark:bg-mainColor/20 text-mainColor dark:text-emerald-400 flex items-center justify-center text-xs font-mono font-bold">
                  04
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                  Warranties & Technical Support
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                We provide a standard 30-day post-launch warranty period on all custom software builds to rectify any critical bugs, integration regressions, or deployment issues directly related to the contracted scope.
              </p>
            </section>

            {/* Contact Support Banner */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-mainColor/10 via-indigo-500/10 to-purple-500/10 border border-mainColor/30 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center sm:text-left">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                  Need a Custom Enterprise SOW or Master Services Agreement?
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  We are happy to sign custom mutual NDAs and bespoke enterprise contracts.
                </p>
              </div>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-mainColor hover:bg-mainColor/90 transition shadow-md whitespace-nowrap"
              >
                Request Enterprise MSA
              </Link>
            </div>
          </div>
        </div>
      </PageLayout>
    </div>
  );
}
