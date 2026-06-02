import React from "react";
import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";

export const metadata = {
  title: "Privacy Policy - QubarTech | Software Development Company",
  description: "Privacy policy and data protection guidelines for QubarTech.",
  alternates: {
    canonical: "https://qubartech.com/privacy", // Using the matched route
  },
};

export default function PrivacyPolicy() {
  return (
    <div className="pb-20">
      <PageHeader
        title="Privacy Policy"
        des="Last updated: April 2026. Learn how we handle, protect, and use your data."
      />

      <PageLayout>
        <div className="mx-auto max-w-4xl space-y-10 rounded-[2rem] bg-white p-6 sm:p-10 lg:p-14 shadow-[0_2px_20px_rgba(0,0,0,0.04)] ring-1 ring-slate-200/50 dark:bg-[#202738] dark:ring-white/5 dark:shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              1. Introduction
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Welcome to QubarTech's Privacy Policy. At QubarTech, a premier software development
              company, we are deeply committed to protecting your personal information and your
              right to privacy. This policy explains how we collect, use, disclose, and safeguard
              your information when you visit our website or use our software development and
              consulting services.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              2. Information We Collect
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              We collect information that you voluntarily provide to us when you express an interest
              in obtaining information about us or our products and services, or when you contact
              us. This may include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-400">
              <li>
                <strong className="text-slate-800 dark:text-slate-300">
                  Personal Information:
                </strong>{" "}
                Names, email addresses, phone numbers, and job titles.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-300">Project Information:</strong>{" "}
                Details, specifications, and intellectual property shared for project scoping.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-300">Analytics Data:</strong> IP
                addresses, browser types, and usage data to improve our website experience.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              3. How We Use Your Information
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              We use personal information collected via our website and services for a variety of
              business purposes described below:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-400">
              <li>
                To provide and deliver products, software solutions, and services you request.
              </li>
              <li>To respond to your inquiries and offer project estimates.</li>
              <li>To improve our website functionality, UX, and security.</li>
              <li>
                To send administrative information, such as updates to our terms, conditions, and
                policies.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              4. Data Security
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              We have implemented appropriate technical and organizational security measures
              designed to protect the security of any personal information we process. However,
              despite our safeguards and efforts to secure your information, no electronic
              transmission over the Internet or information storage technology can be guaranteed to
              be 100% secure.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              5. Sharing Your Information
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              We strictly maintain confidentiality. We only share information with your consent, to
              comply with laws, to provide you with services, to protect your rights, or to fulfill
              business obligations. We never sell your data to third parties.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              6. Google Workspace Add-ons Policy (CV/Resume Version Manager)
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              For users of our{" "}
              <strong className="text-slate-800 dark:text-slate-300">
                CV/Resume Version Manager
              </strong>{" "}
              Google Docs add-on, we strictly safeguard user privacy by operating completely inside the
              Google Workspace sandbox.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-400">
              <li>
                <strong className="text-slate-800 dark:text-slate-300">Data Access & Use:</strong> The
                add-on only accesses your active Google Document to capture snapshot text, and accesses
                Google Drive and Google Sheets to store the snapshots and version indices. This data is
                used solely to provide version history, exports (PDF/DOC), and rollbacks.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-300">Data Storage:</strong> All data,
                documents, and logs are saved exclusively within your personal Google account.
                QubarTech does not host, cache, or store your documents or private indices on our
                servers.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-300">Google API Scopes:</strong> We
                use the minimal required scopes:{" "}
                <code className="text-xs font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">
                  documents.currentonly
                </code>{" "}
                (to read/revert CV text),{" "}
                <code className="text-xs font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">
                  drive.file
                </code>{" "}
                (to create and save PDF/DOC snapshots in your Drive), and{" "}
                <code className="text-xs font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">
                  spreadsheets
                </code>{" "}
                (to log index entries in your Sheet).
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-300">
                  Google Limited Use Policy:
                </strong>{" "}
                The add-on's use and transfer of information received from Google APIs will adhere to
                the{" "}
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  className="text-sky-500 hover:underline dark:text-cyan-400"
                  target="_blank"
                  rel="noreferrer"
                >
                  Google API Services User Data Policy
                </a>
                , including the Limited Use requirements. We never sell, transfer, or share your data
                with any third parties.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              7. Contact Us
            </h2>
            <div className="h-0.5 w-12 rounded-full bg-sky-400 dark:bg-cyan-500"></div>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              If you have questions or comments about this policy, you may email us at{" "}
              <a
                href="mailto:info@qubartech.com"
                className="text-sky-500 hover:underline dark:text-cyan-400"
              >
                info@qubartech.com
              </a>{" "}
              or contact us via our Contact Page.
            </p>
          </section>
        </div>
      </PageLayout>
    </div>
  );
}
