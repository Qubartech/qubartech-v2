"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AIAssistantChat({ onOpenStrategyModal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "welcome-1",
      sender: "ai",
      text: "👋 **Hi! I'm Qubar AI**, your AI Solutions & Engineering Advisor.\n\nLooking to build **Autonomous Agents**, **Enterprise RAG**, or **Custom AI Software** to scale your business? Ask me anything or pick an option below!",
      suggestedActions: [
        "🤖 Recommend AI Architecture",
        "💰 Estimate Cost & Timeline",
        "🔍 Enterprise RAG Capabilities",
        "🚀 Autonomous Agents Workflow",
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      scrollToBottom();
    }
  }, [isOpen, messages]);

  const handleSendMessage = async (textToSend) => {
    const query = textToSend || inputValue;
    if (!query.trim()) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputValue("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          conversationHistory: messages.slice(-6).map((m) => ({
            role: m.sender === "ai" ? "assistant" : "user",
            content: m.text,
          })),
        }),
      });

      const data = await response.json();

      const aiResponse = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text:
          data.reply ||
          "I'm here to help you design, scale, and launch production-ready AI systems. Would you like to book a free 30-min architecture consultation?",
        suggestedActions: data.suggestedActions || [
          "Book AI Strategy Session",
          "Calculate Project ROI",
          "Explore AI Services",
        ],
        leadTrigger: data.leadTrigger,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, aiResponse]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: "ai",
          text: "I'm having a brief connection pause, but our AI engineering team is ready to assist! Click below to book a free strategy session or discuss your project.",
          suggestedActions: ["Book AI Strategy Session", "Send Contact Message"],
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleActionClick = (action) => {
    if (action.toLowerCase().includes("book") || action.toLowerCase().includes("strategy") || action.toLowerCase().includes("session")) {
      if (onOpenStrategyModal) {
        onOpenStrategyModal();
      }
    } else if (action.toLowerCase().includes("calculator") || action.toLowerCase().includes("roi")) {
      const el = document.getElementById("ai-calculator-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      } else {
        handleSendMessage(action);
      }
    } else if (action.toLowerCase().includes("sandbox") || action.toLowerCase().includes("demo")) {
      const el = document.getElementById("ai-playground-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      } else {
        handleSendMessage(action);
      }
    } else {
      handleSendMessage(action);
    }
  };

  // Helper to render bold markdown and lists simply
  const formatText = (text) => {
    return text.split("\n").map((line, idx) => {
      // Process bold **text**
      const parts = line.split(/(\*\*.*?\*\*)/g);
      const formattedLine = parts.map((part, pIdx) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={pIdx} className="font-semibold text-mainColor dark:text-emerald-400">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      });

      return (
        <span key={idx} className="block mb-1">
          {formattedLine}
        </span>
      );
    });
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Open AI Advisor"
          className="relative group flex items-center gap-3 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#04ba90] via-indigo-600 to-purple-600 text-white shadow-2xl hover:shadow-mainColor/40 transition-all duration-300 border border-white/20"
        >
          {/* Pulsing ring */}
          <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-mainColor to-indigo-500 opacity-40 blur-md group-hover:opacity-75 transition duration-500 animate-pulse" />

          {/* Icon */}
          <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm">
            {isOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <span className="text-lg">🤖</span>
            )}
          </div>

          <div className="relative text-left hidden sm:block">
            <div className="text-xs font-bold leading-tight tracking-wide flex items-center gap-1.5">
              <span>Qubar AI Advisor</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <div className="text-[10px] text-white/80">AI Strategy & Instant Quotes</div>
          </div>

          {unreadCount > 0 && !isOpen && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-md">
              {unreadCount}
            </span>
          )}
        </motion.button>
      </div>

      {/* Expandable Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[92vw] sm:w-[420px] h-[580px] max-h-[85vh] bg-white dark:bg-[#0f172a] rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-800 flex flex-col overflow-hidden text-gray-900 dark:text-white backdrop-blur-xl"
          >
            {/* Chat Header */}
            <div className="relative p-4 bg-gradient-to-r from-[#04ba90] via-indigo-600 to-[#1e1b4b] text-white flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-xl border border-white/30 shadow-inner">
                  🤖
                </div>
                <div>
                  <h3 className="font-bold text-sm leading-tight flex items-center gap-1.5">
                    Qubar AI Architect
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 font-medium">
                      Active 24/7
                    </span>
                  </h3>
                  <p className="text-[11px] text-emerald-100 flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 inline-block" />
                    Autonomous Systems & Enterprise AI
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {onOpenStrategyModal && (
                  <button
                    onClick={() => {
                      onOpenStrategyModal();
                      setIsOpen(false);
                    }}
                    title="Book Strategy Call"
                    className="p-1.5 hover:bg-white/20 rounded-lg text-xs font-semibold flex items-center gap-1 transition"
                  >
                    <span>📅 Book Call</span>
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-white/20 rounded-lg transition"
                  aria-label="Minimize Chat"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/60 dark:bg-[#0b1327]/60 text-xs sm:text-sm">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[88%] p-3.5 rounded-2xl ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-mainColor to-indigo-600 text-white rounded-br-none shadow-md"
                        : "bg-white dark:bg-[#1e293b] text-gray-800 dark:text-gray-100 rounded-bl-none shadow-md border border-gray-100 dark:border-gray-700/60"
                    }`}
                  >
                    <div className="leading-relaxed whitespace-pre-wrap">{formatText(msg.text)}</div>
                  </div>

                  <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-1 px-1">
                    {msg.timestamp}
                  </span>

                  {/* Suggested Quick Prompts */}
                  {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[95%]">
                      {msg.suggestedActions.map((action, aIdx) => (
                        <button
                          key={aIdx}
                          onClick={() => handleActionClick(action)}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white dark:bg-[#1e293b] text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 hover:border-indigo-400 transition-all duration-200 shadow-sm"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 p-3 bg-white dark:bg-[#1e293b] rounded-2xl rounded-bl-none w-20 border border-gray-100 dark:border-gray-700/60 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-mainColor animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce [animation-delay:0.4s]" />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Strategy Call Banner */}
            <div className="px-4 py-2 bg-gradient-to-r from-mainColor/10 via-indigo-500/10 to-purple-500/10 border-t border-b border-indigo-100 dark:border-indigo-950 flex items-center justify-between text-[11px]">
              <span className="text-gray-600 dark:text-gray-300">
                🚀 Need a custom AI architecture quote?
              </span>
              <button
                onClick={() => {
                  if (onOpenStrategyModal) onOpenStrategyModal();
                  setIsOpen(false);
                }}
                className="font-bold text-mainColor dark:text-emerald-400 hover:underline"
              >
                Get Blueprint →
              </button>
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-white dark:bg-[#0f172a] border-t border-gray-100 dark:border-gray-800 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about AI Agents, RAG, pricing..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/80 text-xs sm:text-sm focus:ring-2 focus:ring-mainColor focus:outline-none placeholder:text-gray-400"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="p-2.5 rounded-xl bg-gradient-to-r from-mainColor to-indigo-600 text-white disabled:opacity-40 hover:shadow-lg transition-all"
                aria-label="Send message"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
