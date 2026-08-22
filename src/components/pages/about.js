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
          <Image src={AboutImg} alt="Qubartech AI & Engineering Team" height={0} width={0} className="w-full drop-shadow-xl" />
        </div>
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mainColor/10 text-mainColor dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
            Who We Are
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
            Pioneering Enterprise AI & Intelligent Software
          </h1>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
            QubarTech is a forward-thinking artificial intelligence and software development company. We engineer custom AI agents, zero-hallucination enterprise RAG, fine-tuned private models, and high-scale cloud software for visionary startups and global businesses.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
            We are recognized for transparent communication, rapid agile execution (shipping production PoCs in 3-4 weeks), and enterprise-grade data privacy. We don&apos;t just deliver software — we partner closely to ensure continuous model accuracy, observability, and measurable revenue growth.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200 dark:border-gray-800">
            <div>
              <div className="text-2xl font-extrabold text-mainColor dark:text-emerald-400">140+</div>
              <div className="text-xs text-gray-500">Delivered Systems</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">99.2%</div>
              <div className="text-xs text-gray-500">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-purple-600 dark:text-purple-400">100%</div>
              <div className="text-xs text-gray-500">Private & Secure</div>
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
