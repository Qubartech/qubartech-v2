import React from "react";
import { Slide } from "react-awesome-reveal";

export default function ChooseUsCard({ amount, title }) {
  return (
    <Slide triggerOnce direction="up">
      <div className="group relative w-full overflow-hidden rounded-2xl border border-gray-200/80 bg-white/90 px-6 py-8 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-200/60 dark:border-gray-700/60 dark:bg-gray-900/80 dark:shadow-none dark:hover:shadow-indigo-900/40">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100 dark:from-indigo-900/40 dark:via-gray-900" />
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-mainColor/60 via-indigo-500/30 to-transparent blur-3xl opacity-70" />
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-mainColor via-indigo-500 to-purple-500" />

        <div className="relative z-10 flex flex-col items-center text-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-mainColor via-indigo-500 to-purple-600 text-white shadow-xl shadow-mainColor/25 transition duration-500 group-hover:scale-105">
            <i className="bx bx-task text-3xl" aria-hidden="true"></i>
          </div>

          <div className="space-y-1">
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">
              {amount}+
            </h2>
            <p className="text-base font-medium text-gray-600 transition-colors duration-300 group-hover:text-gray-800 dark:text-gray-300 dark:group-hover:text-white">
              {title}
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-semibold text-mainColor/90 transition group-hover:translate-x-1 group-hover:text-indigo-600 dark:text-indigo-300">
            <span>Why we are chosen</span>
            <span aria-hidden="true">→</span>
          </div>
        </div>
      </div>
    </Slide>
  );
}
