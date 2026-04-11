import React from "react";
import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";

export const metadata = {
  title: "Terms of Service - QubarTech | Software Development Company",
  description: "Terms of service and operational guidelines for QubarTech.",
  alternates: {
    canonical: "https://qubartech.com/terms",
  },
};

export default function Terms() {
  return (
    <div className="pb-20">
      <PageHeader
        title="Terms of Service"
        des="Last updated: April 2026. Please read these terms carefully before using our services."
      />

      <PageLayout>
        <div className="mx-auto max-w-4xl space-y-10 rounded-[2rem] bg-white p-6 sm:p-10 lg:p-14 shadow-[0_2px_20px_rgba(0,0,0,0.04)] ring-1 ring-slate-200/50 dark:bg-[#202738] dark:ring-white/5 dark:shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              1. Agreement to Terms
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              By accessing our website and utilizing our software development, design, and
              consulting services, you agree to be bound by these Terms of Service. If you disagree
              with any part of the terms, you may not access the service.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              2. Intellectual Property Rights
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              All source code, design assets, and documentation created by QubarTech during the
              project remain the intellectual property of QubarTech until full payment is received.
              Upon final payment, the intellectual property rights are transferred to the client as
              specified in the specific Project Statement of Work (SOW) or final contract.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              3. Project Timelines & Deliverables
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              We strive to meet all estimated timelines for project milestones. However, software
              development involves dynamic challenges. Any estimated timelines provided are goals,
              not guarantees. We expect clients to provide prompt feedback and necessary resources
              to avoid delays.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              4. Confidentiality (NDA)
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              We respect your business secrets. QubarTech agrees to keep all client data,
              proprietary systems, and business concepts strictly confidential. We are happy to sign
              custom Non-Disclosure Agreements (NDAs) prior to project commencement.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              5. Limitation of Liability
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              In no event shall QubarTech, nor its directors, employees, partners, agents, or
              affiliates, be liable for any indirect, incidental, special, consequential or punitive
              damages, including without limitation, loss of profits, data, use, goodwill, or other
              intangible losses, resulting from your use of our software solutions post-deployment.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              6. Changes to Terms
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              We reserve the right, at our sole discretion, to modify or replace these Terms at any
              time. What constitutes a material change will be determined at our sole discretion. We
              will notify active clients of substantial changes.
            </p>
          </section>
        </div>
      </PageLayout>
    </div>
  );
}
