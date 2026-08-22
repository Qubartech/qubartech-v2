import React from "react";
import Link from "next/link";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import BorderBeam from "@/components/magicui/border-beam";
import {
  ShieldCheck,
  Lock,
  EyeOff,
  Server,
  FileText,
  Mail,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Cpu,
} from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Qubartech - AI & Software Engineering",
  description:
    "Learn how Qubartech protects your privacy, safeguards client intellectual property, and handles data across our AI architectures, web apps, and developer tools.",
  alternates: {
    canonical: "https://qubartech.com/privacy",
  },
};

const policyHighlights = [
  {
    icon: <Lock className="w-5 h-5 text-mainColor dark:text-emerald-400" />,
    title: "Zero Third-Party Data Sale",
    desc: "We never sell, broker, or monetize client data, source code, or private intellectual property.",
  },
  {
    icon: <EyeOff className="w-5 h-5 text-mainColor dark:text-emerald-400" />,
    title: "Strict Confidentiality & NDA",
    desc: "All client architectures, APIs, and business logic are protected under enforceable mutual NDAs.",
  },
  {
    icon: <Server className="w-5 h-5 text-mainColor dark:text-emerald-400" />,
    title: "Zero-Retention AI Pipelines",
    desc: "Enterprise AI and RAG workflows are configured with zero data retention on upstream LLM providers.",
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#070b14] text-gray-900 dark:text-white pb-24">
      <PageTitle title="Privacy Policy - Qubartech" />

      {/* Hero Header */}
      <div className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20 border-b border-gray-200/80 dark:border-gray-800/80 bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-[#0a0f1d] dark:via-[#080c18] dark:to-[#070b14]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-mainColor/10 dark:bg-mainColor/5 rounded-full blur-[140px] pointer-events-none -z-10" />

        <PageLayout>
          <div className="max-w-4xl mx-auto space-y-5 text-center md:text-left">
            {/* Legal Navigation Tabs */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2">
              <Link
                href="/privacy"
                className="px-3.5 py-1 rounded-full text-xs font-bold bg-mainColor text-white shadow-sm"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="px-3.5 py-1 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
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
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Data Protection & Privacy Commitment</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
              Privacy Policy & Data Governance
            </h1>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed">
              Last updated: June 2026. This policy outlines how Qubartech collects, protects, processes, and respects personal data, proprietary codebase assets, and enterprise AI communications.
            </p>
          </div>
        </PageLayout>
      </div>

      <PageLayout>
        <div className="max-w-4xl mx-auto mt-12 space-y-12">
          {/* Key Principles 3-Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {policyHighlights.map((item, idx) => (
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

          {/* Main Policy Document Card */}
          <div className="relative rounded-3xl bg-white dark:bg-gray-900/90 backdrop-blur-xl border border-gray-200/80 dark:border-gray-800 p-7 sm:p-10 lg:p-14 shadow-2xl space-y-10">
            <BorderBeam size={260} duration={16} delay={0} />

            {/* Section 1 */}
            <section className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-mainColor/10 dark:bg-mainColor/20 text-mainColor dark:text-emerald-400 flex items-center justify-center text-xs font-mono font-bold">
                  01
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                  Introduction & Overview
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                At <strong>Qubartech</strong>, we are committed to transparent, robust, and ethical data practices. This Privacy Policy governs our primary website (<a href="https://qubartech.com" className="text-mainColor underline">qubartech.com</a>), our client portal and ERP systems, and the software products, developer add-ons, and AI architectures we build.
              </p>
            </section>

            {/* Section 2 */}
            <section className="space-y-3 pt-6 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-mainColor/10 dark:bg-mainColor/20 text-mainColor dark:text-emerald-400 flex items-center justify-center text-xs font-mono font-bold">
                  02
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                  Information We Collect
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                We only collect data necessary to provide engineering services, consultation, and software functionality:
              </p>
              <ul className="space-y-2.5 pt-1 pl-1">
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  <span className="text-mainColor dark:text-emerald-400 font-bold mt-0.5">•</span>
                  <div>
                    <strong className="text-gray-900 dark:text-white">Direct Client Inquiries:</strong> Name, work email, company, and project scope submitted through contact forms or consultation schedulers.
                  </div>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  <span className="text-mainColor dark:text-emerald-400 font-bold mt-0.5">•</span>
                  <div>
                    <strong className="text-gray-900 dark:text-white">Project Engineering Data:</strong> API credentials, staging environment URLs, and specifications voluntarily provided for development.
                  </div>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  <span className="text-mainColor dark:text-emerald-400 font-bold mt-0.5">•</span>
                  <div>
                    <strong className="text-gray-900 dark:text-white">Technical Analytics:</strong> Anonymized telemetry (device type, page performance, and geographic region) to optimize web latency.
                  </div>
                </li>
              </ul>
            </section>

            {/* Section 3 */}
            <section className="space-y-3 pt-6 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-mainColor/10 dark:bg-mainColor/20 text-mainColor dark:text-emerald-400 flex items-center justify-center text-xs font-mono font-bold">
                  03
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                  Artificial Intelligence & LLM Data Governance
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                For our Autonomous AI Agent and Enterprise RAG solutions:
              </p>
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/60 space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                <div className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-mainColor" />
                  <span>Enterprise Zero Data Retention Guarantee</span>
                </div>
                <p className="leading-relaxed">
                  We integrate enterprise API agreements (Anthropic, OpenAI, AWS Bedrock, and self-hosted vLLM/Ollama models) guaranteeing that your confidential data is never used to train public foundation models.
                </p>
              </div>
            </section>

            {/* Section 4 */}
            <section className="space-y-3 pt-6 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-mainColor/10 dark:bg-mainColor/20 text-mainColor dark:text-emerald-400 flex items-center justify-center text-xs font-mono font-bold">
                  04
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                  Google Workspace Add-On Policy (CV Version Manager)
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                For users of our <strong>CV / Resume Version Manager</strong> Google Docs add-on:
              </p>
              <div className="space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                <p>
                  • <strong>Sandbox Storage:</strong> All snapshots, indexes, and document history remain entirely within your personal Google Drive and connected Spreadsheet. Qubartech never caches or accesses your resume content.
                </p>
                <p>
                  • <strong>Limited API Scopes:</strong> We utilize minimal scopes (<code className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 font-mono text-xs">documents.currentonly</code>, <code className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 font-mono text-xs">drive.file</code>, <code className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 font-mono text-xs">spreadsheets</code>) strictly to execute user-requested snapshot and export operations.
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section className="space-y-3 pt-6 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-mainColor/10 dark:bg-mainColor/20 text-mainColor dark:text-emerald-400 flex items-center justify-center text-xs font-mono font-bold">
                  05
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                  Security, Encryption & Retention
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                We employ industry-grade TLS 1.3 encryption in transit, AES-256 encryption at rest, and strict Role-Based Access Control (RBAC). Client project files and staging database seeds are retained only for the duration of the active statement of work, after which they are securely purged upon client request.
              </p>
            </section>

            {/* Contact Support Banner */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-mainColor/10 via-indigo-500/10 to-purple-500/10 border border-mainColor/30 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center sm:text-left">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                  Questions about our Privacy Practices?
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Our Data Protection Officer and engineering leads are available to discuss custom enterprise compliance.
                </p>
              </div>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-mainColor hover:bg-mainColor/90 transition shadow-md whitespace-nowrap"
              >
                Contact Privacy Team
              </Link>
            </div>
          </div>
        </div>
      </PageLayout>
    </div>
  );
}
