/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { useWindowScrollPositions } from "@/hook/useWindowScrollPositions";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import CustomLayout from "../components/layout";
import AIAssistantChat from "./ai/AIAssistantChat";
import AIStrategyModal from "./ai/AIStrategyModal";

export default function Layout({ children }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [strategyModalOpen, setStrategyModalOpen] = useState(false);
  const [strategyTopic, setStrategyTopic] = useState("");

  const { scrollY } = useWindowScrollPositions();
  const colorTheme = theme === "dark" ? "light" : "dark";

  const backToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const toggleDarkMode = () => {
    setTheme(colorTheme);
  };

  const handleOpenStrategyModal = (topic = "Enterprise AI Architecture") => {
    setStrategyTopic(topic);
    setStrategyModalOpen(true);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div>
      <div className="relative dark:text-white bg-gray-200 dark:bg-[#111827] transition-all overflow-hidden font-nunito">
        <CustomLayout>{children}</CustomLayout>

        {/* Global Floating AI Sales Consultant */}
        {mounted && (
          <>
            <AIAssistantChat onOpenStrategyModal={handleOpenStrategyModal} />
            <AIStrategyModal
              isOpen={strategyModalOpen}
              onClose={() => setStrategyModalOpen(false)}
              defaultTopic={strategyTopic}
            />
          </>
        )}

        <button
          x-data="topBtn"
          id="topButton"
          aria-label="Back to top"
          className={`fixed z-30 p-2 sm:p-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-full shadow-lg bottom-24 right-6 sm:bottom-6 sm:left-6 sm:right-auto transition-all duration-300 hover:scale-110 ${
            scrollY > 300 ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
          }`}
          onClick={backToTop}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            ></path>
          </svg>
        </button>
      </div>
    </div>
  );
}
