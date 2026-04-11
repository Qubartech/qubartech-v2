import React from "react";
import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";

export const metadata = {
  title: "Licensing - QubarTech | Software Development Company",
  description: "Software licensing, open-source compliance, and usage guidelines.",
  alternates: {
    canonical: "https://qubartech.com/licensing",
  },
};

export default function Licensing() {
  return (
    <div className="pb-20">
      <PageHeader
        title="Licensing Information"
        des="Understanding how we license our software deliverables and open-source compliance."
      />

      <PageLayout>
        <div className="mx-auto max-w-4xl space-y-10 rounded-[2rem] bg-white p-6 sm:p-10 lg:p-14 shadow-[0_2px_20px_rgba(0,0,0,0.04)] ring-1 ring-slate-200/50 dark:bg-[#202738] dark:ring-white/5 dark:shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              1. Custom Software Licensing
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              When QubarTech develops a custom software solution tailored specifically for your
              business, we generally offer a{" "}
              <strong>Perpetual, Exclusive, Worldwide License</strong> upon project completion and
              full payment. This means you own the rights to the final codebase to use, distribute,
              and modify internally as you see fit.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              2. Open Source Components
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Modern software development relies heavily on the open-source ecosystem. QubarTech
              utilizes highly secure, widely adopted open-source frameworks (such as Next.js, React,
              and Node.js). Any third-party or open-source libraries used within your project remain
              under their respective licenses (e.g., MIT, Apache 2.0). We ensure all included
              open-source software is commercially viable and does not enforce restrictive viral
              licensing (like standard GPL) on your proprietary code without prior consent.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              3. QubarTech Proprietary Boilerplates
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              To drastically reduce development times and costs for our clients, QubarTech may
              incorporate custom proprietary boilerplates, utility functions, or base UI components
              that we have developed internally over years of experience. We grant a{" "}
              <strong>Non-Exclusive, Perpetual License</strong> to these specific internal
              components as part of your project, meaning you can use them freely within the
              project, but you may not re-package and sell our base boilerplate as a standalone
              product.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              4. SaaS Product Subscriptions
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              For any standard Software as a Service (SaaS) products operated by QubarTech natively,
              usage is governed by a standard Subscription License. This grants the subscriber a
              non-transferable, revocable license to access and use the software while the
              subscription is active. Source code for SaaS products will not be provided to
              end-users unless explicitly arranged in a separate Enterprise agreement.
            </p>
          </section>

          <div className="mt-12 rounded-2xl bg-sky-50 p-6 dark:bg-sky-900/10 dark:ring-1 dark:ring-sky-500/20">
            <p className="text-sm font-medium text-sky-800 dark:text-sky-300/80">
              Note: This page is an overview. Exact licensing details are finalized in specific
              project contracts and statements of work. In the event of a discrepancy, the signed
              contract supersedes this page.
            </p>
          </div>
        </div>
      </PageLayout>
    </div>
  );
}
