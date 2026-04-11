import React from "react";
import Link from "next/link";
import PageLayout from "./pageLayout";

export default function PageHeader({ title, des }) {
  const pageTitle = title || "title";

  return (
    <div className="relative isolate overflow-hidden bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/80 transition-colors duration-300 my-1 lg:mt-6 pt-4 pb-0 sm:pt-4 sm:pb-4 shadow-sm shadow-slate-200/50 dark:shadow-none">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 -z-0 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:28px_28px] dark:bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)]"></div>
      
      {/* Ambient Glow */}
      <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 -translate-y-[40%] h-[300px] w-[500px] rounded-full bg-sky-400 opacity-20 blur-[100px] dark:bg-cyan-500 dark:opacity-10 sm:h-[400px] sm:w-[800px]"></div>

      <PageLayout>
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          
          {/* Breadcrumb Pill */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-[0_2px_10px_rgba(0,0,0,0.02)] backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            <Link href="/" className="transition-colors hover:text-sky-600 dark:hover:text-cyan-400">
              Home
            </Link>
            <svg 
              className="h-3 w-3 text-slate-400 dark:text-slate-500" 
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
            <span className="text-slate-900 dark:text-white capitalize">{pageTitle}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-5xl dark:text-white capitalize">
            {pageTitle}
          </h1>

          {/* Minimal Accent Line */}
          <div className="mt-5 sm:mt-6 h-1 w-12 sm:w-16 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 dark:from-cyan-400 dark:to-blue-500"></div>

          {/* Description */}
          <p className="mt-4 sm:mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            {des || "Lorem ipsum dolor exercitationem sit amet consectetur adipisicing elit. Aliquid, expedita."}
          </p>
          
        </div>
      </PageLayout>
    </div>
  );
}
