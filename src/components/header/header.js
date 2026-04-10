"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import Img from "../../assets/images/business-5840871_1280.webp";
import useWindowDimensions from "./../../hook/getWindowDimensions";
import PageLayout from "../pageLayout";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import ParticlesBackground from "@/components/magicui/particles";

export default function Header() {
  const { height, width } = useWindowDimensions();
  const fillViewport = height > 720 && width > 1024;

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-indigo-50 dark:from-[#0b1020] dark:via-[#0f172a] dark:to-[#0b1020]">
      <ParticlesBackground className="opacity-50" quantity={50} />
      <div className="absolute -left-10 top-10 h-72 w-72 rounded-full bg-mainColor/20 blur-3xl" />
      <div className="absolute right-0 top-1/4 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />

      <PageLayout>
        <div
          className={`grid grid-cols-1 items-center gap-10 overflow-hidden lg:grid-cols-12 ${
            fillViewport ? "h-[calc(100vh-100px)]" : "py-12"
          }`}
        >
          <div className="lg:col-span-7 xl:max-w-[720px] flex flex-col gap-8  lg:text-left">
            <AnimatedGradientText className="self-center lg:self-start">
              <span className="h-2 w-2 rounded-full bg-green-500 mr-2" aria-hidden="true"></span>
              <span className="text-sm font-semibold">Software craftsmanship for modern teams</span>
            </AnimatedGradientText>

            <div className="space-y-4">
              <h1 className="text-3xl font-semibold leading-tight text-gray-900 md:text-5xl md:leading-[1.1] dark:text-white">
                Build secure, scalable software with
                <span className="bg-gradient-to-r from-mainColor via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                  {" "}
                  Qubartech
                </span>
              </h1>
              <p className="text-lg text-gray-700 md:text-xl dark:text-gray-300">
                We design, ship, and support cloud-native products with rigorous security, fast
                delivery, and measurable business outcomes.
              </p>
            </div>

            {/* <div className="flex flex-col items-center gap-4 sm:flex-row lg:items-start">
              <MagneticButton>
                <ShimmerButton
                  background="linear-gradient(135deg, #04ba90 0%, #059669 100%)"
                  className="shadow-lg shadow-mainColor/30"
                >
                  Start a project →
                </ShimmerButton>
              </MagneticButton>
              <MagneticButton>
                <button className="inline-flex items-center justify-center rounded-xl border border-indigo-200 bg-white/50 px-6 py-3 text-base font-semibold text-indigo-700 backdrop-blur transition hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 dark:border-indigo-900/50 dark:bg-slate-900/50 dark:text-indigo-100 dark:hover:border-indigo-500 dark:hover:text-white">
                  View capabilities
                </button>
              </MagneticButton>
            </div> */}

            <div className="flex flex-col items-center gap-4 sm:flex-row lg:items-start">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-mainColor px-6 py-3 text-base font-semibold text-white shadow-lg shadow-mainColor/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mainColor"
              >
                Start a project
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-xl border border-indigo-200 px-6 py-3 text-base font-semibold text-indigo-700 transition hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 dark:border-indigo-900/50 dark:text-indigo-100 dark:hover:border-indigo-500 dark:hover:text-white"
              >
                View capabilities
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
              {[
                { label: "Enterprise projects", value: "30+" },
                { label: "Avg. launch time", value: "8 weeks" },
                { label: "Uptime across fleets", value: "99.98%" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-gray-200/80 bg-white/70 px-4 py-3 text-sm shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800/60 dark:bg-gray-900/60"
                >
                  <div className="text-xl font-semibold text-gray-900 dark:text-white">
                    {item.value}
                  </div>
                  <div className="mt-1 text-gray-600 dark:text-gray-300">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[620px] rounded-[28px] border border-indigo-100/70 bg-white/60 p-4 shadow-2xl shadow-indigo-100/70 backdrop-blur dark:border-indigo-900/40 dark:bg-[#0d1428]/70 dark:shadow-none pc">
              <div
                className="absolute inset-x-6 top-6 h-12 rounded-2xl bg-gradient-to-r from-mainColor via-indigo-500 to-purple-600 blur-2xl opacity-60"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[20px] border border-white/60 shadow-lg shadow-indigo-200/50 dark:border-indigo-900/60 p-5">
                <Image
                  src={Img}
                  alt="Engineering team collaborating"
                  className="h-full w-full object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 via-transparent to-transparent dark:from-gray-900/50" />
              </div>
            </div>
          </div>
        </div>
      </PageLayout>
    </div>
  );
}
