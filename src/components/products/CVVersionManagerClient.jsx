"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Fade } from "react-awesome-reveal";
import Link from "next/link";
import {
  FileText,
  History,
  FolderOpen,
  ShieldCheck,
  CheckCircle2,
  Database,
  Sparkles,
  Clock,
  ArrowRight,
  Download,
  ChevronRight,
  Info,
  Layers,
  FileCheck
} from "lucide-react";

export default function CVVersionManagerClient() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [selectedDemoTab, setSelectedDemoTab] = useState("docs");

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const features = [
    {
      icon: <Layers className="h-6 w-6 text-emerald-500" />,
      title: "Categorized Snapshots",
      description: "Save custom versions of your CV or Resume categorized by target roles (e.g., Software Engineering, Product Management, Design)."
    },
    {
      icon: <History className="h-6 w-6 text-emerald-500" />,
      title: "Version Control History",
      description: "Keep a complete history of all your CV modifications. View who saved them, when they were saved, and why."
    },
    {
      icon: <Download className="h-6 w-6 text-emerald-500" />,
      title: "Multi-Format Exports",
      description: "For every saved snapshot, the add-on automatically prepares both PDF and editable DOC formats, available with one click."
    },
    {
      icon: <FileCheck className="h-6 w-6 text-emerald-500" />,
      title: "Instant Checkout",
      description: "Need to apply for a job using an older CV version? Checkout that specific version to restore it in Google Docs instantly."
    },
    {
      icon: <Database className="h-6 w-6 text-emerald-500" />,
      title: "Drive & Spreadsheets Storage",
      description: "Your document copies are stored safely in Google Drive, and the version list index is stored cleanly in Google Sheets."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-emerald-500" />,
      title: "100% Data Sovereignty",
      description: "All files and logs are saved exclusively within your personal Google account. No external servers, no tracking."
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Install & Open",
      description: "Install the add-on from Google Workspace Marketplace and launch it directly from the Extensions menu inside any Google Doc."
    },
    {
      number: "02",
      title: "Create Snapshot",
      description: "Give your snapshot a custom name and select or create a job category. The add-on captures the active document state."
    },
    {
      number: "03",
      title: "Drive Export & Sync",
      description: "The add-on creates PDF and DOC files of the snapshot in Google Drive and logs the version entry in Google Spreadsheets."
    },
    {
      number: "04",
      title: "Manage & Checkout",
      description: "Browse version history anytime in the sidebar. Click checkout to roll back the current doc to that exact point."
    }
  ];

  const scopes = [
    {
      name: "documents.currentonly",
      url: "https://www.googleapis.com/auth/documents.currentonly",
      title: "Manage the Document it is Running In",
      use: "Required to read the content of your current CV/Resume when saving a snapshot, and to write content back to the document when checking out or reverting to an older version."
    },
    {
      name: "drive.file",
      url: "https://www.googleapis.com/auth/drive.file",
      title: "Store Snapshot Files in Google Drive",
      use: "Used to create a dedicated 'CV Version Manager' folder in your Google Drive and automatically save exported PDF and DOC snapshots there."
    },
    {
      name: "spreadsheets",
      url: "https://www.googleapis.com/auth/spreadsheets",
      title: "Manage Version Index in Google Sheets",
      use: "Used to create and update a master version log spreadsheet. This serves as the database index keeping track of all your custom versions, dates, and categories."
    }
  ];

  const faqs = [
    {
      q: "How does the CV/Resume Version Manager store my data?",
      a: "All of your CV documents, PDF/DOC exports, and version lists are stored directly within your own Google Drive and Google Sheets. The add-on processes everything locally in your browser and your private Google Drive space. No data is sent to external databases or third-party servers."
    },
    {
      q: "What does checking out a version do?",
      a: "When you select a historical snapshot and click 'Checkout', the add-on replaces the content of your active Google Doc with the exact content of that snapshot. This lets you quickly switch your active resume to adapt to different job roles."
    },
    {
      q: "Can I download the PDF or DOC file of a version directly?",
      a: "Yes! Every time you save a snapshot, the add-on creates a matching PDF copy and DOC backup file inside your Google Drive. You can find their direct links right in the Google Docs sidebar, letting you share or download them immediately."
    },
    {
      q: "Why does the add-on ask for Google Drive permissions?",
      a: "The 'drive.file' scope is required so that the add-on can create the PDF and DOC backups and keep them organized in a 'CV Version Manager' folder inside your own Google Drive. The add-on cannot access files in your Google Drive that it did not create itself."
    },
    {
      q: "Is there a limit to how many versions I can keep?",
      a: "There is no built-in limit! You can keep as many versions as your Google Drive storage allows. Because the index is stored in a Google Sheet, it can easily handle thousands of snapshot records."
    }
  ];

  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-100 bg-slate-50/50 dark:bg-slate-950/20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-24">
        {/* Decorative Blur Backgrounds */}
        <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/5"></div>
        <div className="absolute top-1/3 right-1/4 -z-10 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-500/5"></div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                <Sparkles className="h-4 w-4 animate-pulse" />
                Google Workspace Add-on
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
                CV & Resume
                <span className="block mt-1 bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  Version Manager
                </span>
              </h1>
              <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl">
                The ultimate productivity add-on for Google Docs. Tailor your resume for specific job openings, keep an organized version history by categories, and switch or download PDF/DOC versions of your CV instantly—all powered securely by your own Google Drive.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="#how-it-works"
                  className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:shadow-lg hover:shadow-emerald-500/20 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center gap-2"
                >
                  See How It Works <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#oauth-scopes"
                  className="px-6 py-3 rounded-xl font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                >
                  Verify Permissions
                </a>
              </div>

              {/* Badges Info */}
              <div className="flex flex-wrap items-center gap-6 pt-6 text-slate-500 dark:text-slate-400 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  <span>Google docs integrated</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  <span>Zero database hosting</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  <span>Branding verified</span>
                </div>
              </div>
            </div>

            {/* Sidebar Visual Mockup */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[380px] bg-white dark:bg-[#151c2c] rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-slate-200/60 dark:border-slate-800/80 overflow-hidden ring-1 ring-slate-100 dark:ring-white/5">
                {/* Mockup Header */}
                <div className="bg-slate-50 dark:bg-slate-900/60 px-5 py-4 border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="h-7.5 w-7.5 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">
                      VM
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-950 dark:text-white leading-none">
                        Version Manager
                      </h4>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-none">
                        Google Docs Add-on
                      </span>
                    </div>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                </div>

                {/* Mockup Body */}
                <div className="p-5 space-y-4">
                  {/* Top Input Area */}
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Save Current Version
                    </label>
                    <input
                      type="text"
                      placeholder="Snapshot Name (e.g., Google SWE v1)"
                      disabled
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-400"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        disabled
                        className="w-full text-xs px-3.5 py-2 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-400"
                      >
                        <option>Category...</option>
                      </select>
                      <button
                        disabled
                        className="w-full py-2 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-semibold text-xs rounded-xl cursor-not-allowed flex items-center justify-center gap-1"
                      >
                        <Sparkles className="h-3 w-3" /> Save Version
                      </button>
                    </div>
                  </div>

                  {/* Version List */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                        Saved Versions (3)
                      </label>
                      <span className="text-[10px] text-emerald-500 font-semibold">
                        In Sheets Log
                      </span>
                    </div>

                    <div className="space-y-2">
                      {/* Active Version */}
                      <div className="p-3 rounded-2xl bg-emerald-50/40 dark:bg-emerald-500/5 border border-emerald-500/30 flex flex-col gap-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
                            Google SWE Candidate v2
                          </span>
                          <span className="text-[9px] px-2 py-0.5 rounded-full font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                            Active
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-slate-400">
                          <span>Category: Software Eng.</span>
                          <span>Saved 2 hrs ago</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[9px] text-slate-500 flex items-center gap-1 cursor-default hover:text-emerald-500">
                            <Download className="h-2.5 w-2.5" /> PDF
                          </span>
                          <span className="text-[9px] text-slate-500 flex items-center gap-1 cursor-default hover:text-emerald-500">
                            <Download className="h-2.5 w-2.5" /> DOCX
                          </span>
                        </div>
                      </div>

                      {/* Version 2 */}
                      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/80 flex flex-col gap-1 opacity-80 hover:opacity-100 transition-opacity">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                            Meta PM Consultant v1
                          </span>
                          <span className="text-[9px] font-bold text-slate-400">
                            v1.1
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-slate-400">
                          <span>Category: PM</span>
                          <span>Saved 1 day ago</span>
                        </div>
                        <div className="flex gap-2 items-center justify-between mt-1">
                          <div className="flex gap-2">
                            <span className="text-[9px] text-slate-500 flex items-center gap-0.5">
                              <Download className="h-2.5 w-2.5" /> PDF
                            </span>
                            <span className="text-[9px] text-slate-500 flex items-center gap-0.5">
                              <Download className="h-2.5 w-2.5" /> DOCX
                            </span>
                          </div>
                          <button
                            disabled
                            className="px-2 py-0.5 text-[9px] font-semibold text-emerald-500 dark:text-emerald-400 border border-emerald-500/20 rounded-md hover:bg-emerald-500/5"
                          >
                            Checkout
                          </button>
                        </div>
                      </div>

                      {/* Version 1 */}
                      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/80 flex flex-col gap-1 opacity-80 hover:opacity-100 transition-opacity">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                            Startup General Resume
                          </span>
                          <span className="text-[9px] font-bold text-slate-400">
                            v1.0
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-slate-400">
                          <span>Category: General</span>
                          <span>Saved 4 days ago</span>
                        </div>
                        <div className="flex gap-2 items-center justify-between mt-1">
                          <div className="flex gap-2">
                            <span className="text-[9px] text-slate-500 flex items-center gap-0.5">
                              <Download className="h-2.5 w-2.5" /> PDF
                            </span>
                          </div>
                          <button
                            disabled
                            className="px-2 py-0.5 text-[9px] font-semibold text-emerald-500 dark:text-emerald-400 border border-emerald-500/20 rounded-md hover:bg-emerald-500/5"
                          >
                            Checkout
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Grid Section */}
      <section className="py-16 md:py-24 bg-white dark:bg-[#151c2c]/40 border-y border-slate-200/50 dark:border-slate-800/50 transition-colors">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <div className="mx-auto max-w-3xl space-y-4 mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-900 dark:text-white">
              Why CV/Resume Version Manager?
            </h2>
            <div className="mx-auto h-1 w-12 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500"></div>
            <p className="text-slate-600 dark:text-slate-400">
              Stop maintaining ten separate copy-paste files of your resume (e.g. Resume_v1_final_final.docx). Use professional version management in one unified workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="group p-8 rounded-3xl bg-slate-50 dark:bg-[#151c2c]/80 border border-slate-200/40 dark:border-slate-800/50 text-left hover:shadow-xl hover:shadow-emerald-500/5 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {feat.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Walkthrough */}
      <section id="how-it-works" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <div className="mx-auto max-w-3xl space-y-4 mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-900 dark:text-white">
              How It Works Under the Hood
            </h2>
            <div className="mx-auto h-1 w-12 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500"></div>
            <p className="text-slate-600 dark:text-slate-400">
              An elegant combination of Google Workspace Apps Script, Google Docs, Drive, and Sheets.
            </p>
          </div>

          {/* Steps Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((st, idx) => (
              <div key={idx} className="relative p-6 bg-white dark:bg-[#151c2c]/40 rounded-3xl border border-slate-200/40 dark:border-slate-800/50 flex flex-col text-left">
                <span className="text-5xl font-black text-emerald-500/10 dark:text-emerald-500/5 absolute right-6 top-6 select-none">
                  {st.number}
                </span>
                <div className="h-8 w-8 rounded-full bg-emerald-500 text-white font-bold text-sm flex items-center justify-center mb-4">
                  {idx + 1}
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {st.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {st.description}
                </p>
              </div>
            ))}
          </div>

          {/* Storage Architecture Mock Diagram */}
          <div className="mt-16 p-8 md:p-12 rounded-3xl bg-slate-900 text-white border border-slate-800 text-left max-w-4xl mx-auto shadow-2xl">
            <h3 className="text-xl font-bold flex items-center gap-2 text-emerald-400 mb-4">
              <Database className="h-5 w-5" /> Storage & Directory Flow
            </h3>
            <p className="text-sm text-slate-300 mb-8">
              The add-on maintains all files in your personal Google storage, ensuring that Qubartech never accesses or stores your CV files. Let's trace how the data flows:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest">User Google Doc</h4>
                <p className="text-xs text-slate-400">
                  The active Google Doc containing your resume coordinates version capture. Apps Script reads the text dynamically.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Google Drive Folder</h4>
                <p className="text-xs text-slate-400">
                  A dedicated folder created under your Drive called <strong>CV Version Manager</strong>. It stores the snapshot backups in PDF and DOC formats.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Google Spreadsheets Log</h4>
                <p className="text-xs text-slate-400">
                  A database sheet created in your Drive. It lists snapshot titles, unique file IDs, target categories, and creation dates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google OAuth Permissions and Security Verification */}
      <section id="oauth-scopes" className="py-16 md:py-24 bg-white dark:bg-[#151c2c]/40 border-y border-slate-200/50 dark:border-slate-800/50 transition-colors">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-4 text-center mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-900 dark:text-white">
              Google OAuth Verification & Scopes
            </h2>
            <div className="mx-auto h-1 w-12 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500"></div>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              This add-on requires specific authorization permissions (scopes) from your Google Account. Here is the full disclosure of what permissions are used and why.
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {scopes.map((sc, idx) => (
              <div key={idx} className="p-6 md:p-8 rounded-3xl bg-slate-50 dark:bg-[#151c2c] border border-slate-200/60 dark:border-slate-800 flex flex-col md:flex-row gap-6 items-start hover:shadow-lg transition-all duration-300">
                <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/20 flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-6 w-6 text-emerald-500" />
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {sc.title}
                    </h3>
                    <code className="text-xs px-2.5 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono">
                      {sc.name}
                    </code>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {sc.use}
                  </p>
                </div>
              </div>
            ))}

            {/* Zero External Transits Guarantee Card */}
            <div className="mt-8 p-6 md:p-8 rounded-[2rem] bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 text-center max-w-3xl mx-auto space-y-4">
              <Info className="h-8 w-8 text-emerald-500 mx-auto" />
              <h4 className="text-lg font-bold text-slate-950 dark:text-white">
                Our Guarantee: Absolute Privacy & Security
              </h4>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
                The CV/Resume Version Manager operates strictly under Google Apps Script executing in your own Workspace runtime. <strong>No documents, names, spreadsheets, or version indexes are ever uploaded to, cached by, or shared with Qubartech or any third-party services.</strong> All operations are done securely between the Google Docs API and your personal Google Drive storage.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <Link
                  href="/privacy"
                  className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 underline underline-offset-4"
                >
                  View Full Privacy Policy
                </Link>
                <span className="text-slate-300 dark:text-slate-800">|</span>
                <Link
                  href="/terms"
                  className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 underline underline-offset-4"
                >
                  View Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion FAQs Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <div className="mx-auto h-1 w-12 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500"></div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200/60 dark:border-slate-800/80 bg-white dark:bg-[#151c2c]/40 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-[#151c2c]/80 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronRight
                      className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-90 text-emerald-500" : ""
                        }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/40">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="pb-20 pt-10">
        <div className="mx-auto max-w-5xl px-6">
          <div className="p-8 md:p-14 rounded-[2.5rem] bg-gradient-to-r from-emerald-500/10 to-teal-500/10 dark:from-emerald-500/15 dark:to-teal-500/15 border border-emerald-500/25 text-center space-y-6 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-emerald-500/10 blur-2xl"></div>
            <div className="absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-teal-500/10 blur-2xl"></div>

            <h3 className="text-3xl font-extrabold text-slate-950 dark:text-white">
              Ready to Upgrade Your CV Workflow?
            </h3>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              Get the CV/Resume Version Manager add-on today and start tailoring your resumes professionally and securely.
            </p>
            <div className="pt-2">
              <button
                disabled
                className="px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:shadow-xl hover:shadow-emerald-500/20 text-white font-semibold rounded-2xl hover:scale-[1.02] active:scale-95 transition-all duration-300 cursor-not-allowed inline-flex items-center gap-2"
              >
                Install Google Docs Add-on <ArrowRight className="h-4.5 w-4.5" />
              </button>
            </div>
            <span className="block text-[11px] font-medium text-slate-400 tracking-wider">
              FREE TO INSTALL • SECURE GOOGLE INTEGRATION
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
