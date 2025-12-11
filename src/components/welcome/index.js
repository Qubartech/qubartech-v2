import React from "react";
import Title from "../title";

function Welcome() {
  const highlights = [
    "Product strategy to launch",
    "Cloud-native, security-first delivery",
    "Continuous support and iteration",
  ];

  const stats = [
    { label: "Projects delivered", value: "120+" },
    { label: "Avg. launch time", value: "8 weeks" },
    { label: "Client satisfaction", value: "98%" },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-200/60 bg-white/50 px-4 py-10 shadow-sm ring-1 ring-transparent backdrop-blur-sm transition-colors dark:border-gray-800/80 dark:bg-gray-900/40 sm:px-8 md:px-10 mb-9">
      <div className="absolute inset-0 pointer-events-none opacity-60">
        <div className="absolute -left-20 top-6 h-40 w-40 rounded-full bg-mainColor/15 blur-3xl" />
        <div className="absolute right-0 top-10 h-32 w-32 rounded-full bg-indigo-500/15 blur-3xl" />
      </div>

      <div className="relative space-y-6 text-center">
        <div className="inline-flex items-center justify-center gap-2 self-center rounded-full border border-indigo-100/80 bg-white/70 px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm backdrop-blur dark:border-indigo-900/60 dark:bg-gray-900/60 dark:text-indigo-200">
          <span className="h-2 w-2 rounded-full bg-mainColor dark:bg-emerald-300" aria-hidden="true"></span>
          Building software that lasts
        </div>

        <Title title="Welcome to Qubartech" className="text-center" />

        <p className="mx-auto max-w-3xl text-base font-medium leading-7 text-gray-700 dark:text-gray-400 sm:text-lg">
          We are a Bangladesh-based team crafting secure, scalable web and mobile products. From discovery to delivery, we partner closely to ship reliable experiences for global clients.
        </p>
      </div>
    </div>
  );
}

export default Welcome;