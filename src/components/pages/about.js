import Image from "next/image";
import React from "react";
import AboutImg from "../../assets/images/png/about.png";
import Faq from "./../faq/index";
import HaveQuestion from "./../haveQuestion/index";
import AICaseStudies from "../ai/AICaseStudies";
import AITechStack from "../ai/AITechStack";

export default function AboutPage(props) {
  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-2 items-center gap-10 gap">
        <div>
          <Image src={AboutImg} alt="Qubartech AI Startup Team" height={0} width={0} className="w-full drop-shadow-xl" />
        </div>
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mainColor/10 text-mainColor dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
            🚀 The Qubartech Story
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
            An Agile AI Startup Built for Next-Gen Founders & Builders
          </h1>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
            QubarTech is a fast-paced artificial intelligence and modern software engineering startup. Founded in the intelligence era, we are unburdened by legacy tech stacks or slow corporate agency bureaucracy. We are built to move fast and engineer scalable, production-ready AI products.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
            Whether you are a fellow startup founder looking to launch an AI MVP in record time, or an established business seeking to automate operations with autonomous agents and enterprise RAG, we partner with you directly. You get transparent communication, milestone-driven sprints, and founder-led engineering excellence from Day 1.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200 dark:border-gray-800">
            <div>
              <div className="text-2xl font-extrabold text-mainColor dark:text-emerald-400">0 → 1</div>
              <div className="text-xs text-gray-500">Launch Velocity</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">2-4 Wks</div>
              <div className="text-xs text-gray-500">Rapid MVP Sprint</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-purple-600 dark:text-purple-400">100%</div>
              <div className="text-xs text-gray-500">Founder Dedication</div>
            </div>
          </div>
        </div>
      </div>

      <AICaseStudies />
      <AITechStack />
      <Faq />
      <HaveQuestion />
    </>
  );
}
