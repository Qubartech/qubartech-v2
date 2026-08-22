import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageTitle from "@/components/pageTitle";
import PageLayout from "@/components/pageLayout";
import Header from "@/components/header/header";
import BorderBeam from "@/components/magicui/border-beam";
import { fetchProductBySlug } from "@/lib/products";
import { ShieldCheck, Lock, ArrowLeft, ExternalLink, Mail, CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const productName = resolvedParams?.productName;
  const product = await fetchProductBySlug(productName);

  if (!product) {
    return {
      title: "Privacy Policy - Qubartech",
      description: "Product privacy policy and data governance.",
    };
  }

  const title = `${product.shortName || product.name} Privacy Policy | Qubartech`;
  const description = `Learn how user privacy, data security, and compliance are handled for ${product.name}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://qubartech.com/products/${product.slug}/privacy`,
    },
  };
}

function parseInline(text) {
  if (!text) return "";

  const regex = /(\*\*.*?\*\*|\*[^*]+?\*|`.*?`|\[.*?\]\(.*?\))/g;
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={idx} className="font-bold text-gray-900 dark:text-white">
          {parseInline(part.slice(2, -2))}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length >= 2) {
      return (
        <em key={idx} className="italic text-gray-800 dark:text-gray-200">
          {parseInline(part.slice(1, -1))}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={idx}
          className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-mainColor dark:text-emerald-400 font-semibold border border-gray-200/60 dark:border-gray-700/60"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("[") && part.includes("](")) {
      const match = part.match(/\[(.*?)\]\((.*?)\)/);
      if (match) {
        return (
          <a
            key={idx}
            href={match[2]}
            className="text-mainColor hover:underline dark:text-emerald-400 font-semibold inline-flex items-center gap-0.5"
            target="_blank"
            rel="noreferrer"
          >
            <span>{parseInline(match[1])}</span>
            <span className="text-[10px]">↗</span>
          </a>
        );
      }
    }
    return part;
  });
}

function parseMarkdownToBlocks(text) {
  if (!text || !text.trim()) return [];

  const lines = text.split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Code blocks
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ type: "code", lang, content: codeLines.join("\n") });
      continue;
    }

    // Callouts
    if (/^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING)\]/i.test(trimmed)) {
      const match = trimmed.match(/^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING)\]/i);
      const calloutType = match ? match[1].toUpperCase() : "NOTE";
      const calloutLines = [];
      i++;
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        calloutLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({ type: "callout", calloutType, content: calloutLines.join("\n") });
      continue;
    }

    // Blockquote
    if (trimmed.startsWith("> ")) {
      const quoteLines = [trimmed.replace(/^>\s+/, "")];
      i++;
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s+/, ""));
        i++;
      }
      blocks.push({ type: "blockquote", content: quoteLines.join("\n") });
      continue;
    }

    // Headings
    if (trimmed.startsWith("# ")) {
      blocks.push({ type: "h1", content: trimmed.replace(/^#\s+/, "") });
      i++;
      continue;
    }
    if (trimmed.startsWith("## ")) {
      blocks.push({ type: "h2", content: trimmed.replace(/^##\s+/, "") });
      i++;
      continue;
    }
    if (trimmed.startsWith("### ")) {
      blocks.push({ type: "h3", content: trimmed.replace(/^###\s+/, "") });
      i++;
      continue;
    }
    if (trimmed.startsWith("#### ")) {
      blocks.push({ type: "h4", content: trimmed.replace(/^####\s+/, "") });
      i++;
      continue;
    }

    // Horizontal Rule
    if (/^(\-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    // Bullet List
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [trimmed.replace(/^[-*]\s+/, "")];
      i++;
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    // Numbered List
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [trimmed.replace(/^\d+\.\s+/, "")];
      i++;
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    // Paragraph
    const pLines = [rawLine];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith(">") &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^(\-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim())
    ) {
      pLines.push(lines[i]);
      i++;
    }
    blocks.push({ type: "p", content: pLines.join("\n") });
  }

  return blocks;
}

function renderMarkdown(text) {
  if (!text || !text.trim()) {
    return (
      <div className="py-12 text-center text-gray-400 italic text-sm">
        No privacy policy content configured.
      </div>
    );
  }

  const blocks = parseMarkdownToBlocks(text);

  return blocks.map((block, idx) => {
    if (block.type === "h1") {
      return (
        <h2
          key={idx}
          className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900 dark:text-white mt-8 mb-4 border-b pb-2.5 border-gray-200 dark:border-gray-800"
        >
          {parseInline(block.content)}
        </h2>
      );
    }

    if (block.type === "h2") {
      return (
        <h3
          key={idx}
          className="text-lg sm:text-xl font-bold tracking-tight text-gray-900 dark:text-white mt-8 mb-3 flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-mainColor dark:bg-emerald-400 shrink-0"></span>
          <span>{parseInline(block.content)}</span>
        </h3>
      );
    }

    if (block.type === "h3") {
      return (
        <h4
          key={idx}
          className="text-base sm:text-lg font-bold text-gray-800 dark:text-gray-200 mt-6 mb-2"
        >
          {parseInline(block.content)}
        </h4>
      );
    }

    if (block.type === "h4") {
      return (
        <h5
          key={idx}
          className="text-sm sm:text-base font-bold text-gray-700 dark:text-gray-300 mt-4 mb-2"
        >
          {parseInline(block.content)}
        </h5>
      );
    }

    if (block.type === "callout") {
      const isTip = block.calloutType === "TIP";
      const isWarn = block.calloutType === "WARNING";
      const isImp = block.calloutType === "IMPORTANT";

      return (
        <div
          key={idx}
          className={`p-4 rounded-2xl my-4 text-sm border ${
            isTip
              ? "bg-emerald-50/80 dark:bg-emerald-950/20 border-emerald-500/30 text-emerald-800 dark:text-emerald-300"
              : isWarn
              ? "bg-amber-50/80 dark:bg-amber-950/20 border-amber-500/30 text-amber-800 dark:text-amber-300"
              : isImp
              ? "bg-rose-50/80 dark:bg-rose-950/20 border-rose-500/30 text-rose-800 dark:text-rose-300"
              : "bg-blue-50/80 dark:bg-blue-950/20 border-blue-500/30 text-blue-800 dark:text-blue-300"
          }`}
        >
          <div className="font-bold mb-1.5 flex items-center gap-1.5 uppercase tracking-wider text-xs">
            {isTip ? "💡 Pro Tip" : isWarn ? "⚠️ Caution" : isImp ? "⚡ Important" : "ℹ️ Note"}
          </div>
          <div className="leading-relaxed">
            {block.content.split("\n").map((line, lIdx, arr) => (
              <React.Fragment key={lIdx}>
                {parseInline(line)}
                {lIdx < arr.length - 1 && <br />}
              </React.Fragment>
            ))}
          </div>
        </div>
      );
    }

    if (block.type === "blockquote") {
      return (
        <blockquote
          key={idx}
          className="border-l-4 border-mainColor/60 pl-4 py-2 my-4 italic text-gray-600 dark:text-gray-400 bg-gray-50/50 dark:bg-gray-800/30 rounded-r-xl"
        >
          {block.content.split("\n").map((line, lIdx, arr) => (
            <React.Fragment key={lIdx}>
              {parseInline(line)}
              {lIdx < arr.length - 1 && <br />}
            </React.Fragment>
          ))}
        </blockquote>
      );
    }

    if (block.type === "code") {
      return (
        <div
          key={idx}
          className="rounded-2xl overflow-hidden my-4 border border-gray-800 bg-gray-950 text-gray-100"
        >
          {block.lang && (
            <div className="bg-gray-900/90 px-4 py-1.5 text-[11px] font-mono text-gray-400 border-b border-gray-800 flex justify-between items-center">
              <span>{block.lang}</span>
              <span className="text-[10px] uppercase tracking-wider">code</span>
            </div>
          )}
          <pre className="p-4 overflow-x-auto text-xs font-mono leading-relaxed text-gray-200">
            <code>{block.content}</code>
          </pre>
        </div>
      );
    }

    if (block.type === "ul") {
      return (
        <ul key={idx} className="space-y-2 my-3 pl-1">
          {block.items.map((item, itemIdx) => (
            <li
              key={itemIdx}
              className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
            >
              <span className="text-mainColor dark:text-emerald-400 mt-1 shrink-0 font-black">•</span>
              <div className="flex-1">{parseInline(item)}</div>
            </li>
          ))}
        </ul>
      );
    }

    if (block.type === "ol") {
      return (
        <ol key={idx} className="space-y-2 my-3 pl-1">
          {block.items.map((item, itemIdx) => (
            <li
              key={itemIdx}
              className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
            >
              <span className="w-5 h-5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 flex items-center justify-center text-[10px] font-mono font-bold shrink-0 mt-0.5 border border-gray-200 dark:border-gray-700">
                {itemIdx + 1}
              </span>
              <div className="flex-1">{parseInline(item)}</div>
            </li>
          ))}
        </ol>
      );
    }

    if (block.type === "hr") {
      return <hr key={idx} className="my-6 border-gray-200 dark:border-gray-800" />;
    }

    return (
      <p key={idx} className="text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-300 mb-3.5">
        {block.content.split("\n").map((line, lIdx, arr) => (
          <React.Fragment key={lIdx}>
            {parseInline(line)}
            {lIdx < arr.length - 1 && <br />}
          </React.Fragment>
        ))}
      </p>
    );
  });
}

export default async function ProductPrivacyPage({ params }) {
  const resolvedParams = await params;
  const productName = resolvedParams?.productName;
  const product = await fetchProductBySlug(productName);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#070b14] text-gray-900 dark:text-white pb-20">
      <PageTitle title={`${product.name} Privacy Policy`} />

      {/* Hero Header */}
      <div className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16 border-b border-gray-200/80 dark:border-gray-800/80 bg-gray-50/50 dark:bg-[#0a0f1d]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-mainColor/10 dark:bg-mainColor/5 rounded-full blur-[120px] pointer-events-none" />

        <PageLayout>
          <div className="max-w-4xl mx-auto space-y-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 font-medium">
              <Link href="/" className="hover:text-mainColor transition">
                Home
              </Link>
              <span>/</span>
              <Link href="/products" className="hover:text-mainColor transition">
                Products
              </Link>
              <span>/</span>
              <Link href={`/products/${product.slug}`} className="hover:text-mainColor transition">
                {product.shortName || product.name}
              </Link>
              <span>/</span>
              <span className="text-gray-900 dark:text-white font-semibold">Privacy Policy</span>
            </nav>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-mainColor/10 text-mainColor dark:text-emerald-400 border border-mainColor/30 text-xs font-bold uppercase tracking-wider">
                <Lock className="w-3 h-3" />
                <span>Data Protection & Privacy</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
              {product.name} — Privacy Policy
            </h1>

            <p className="text-sm text-gray-600 dark:text-gray-400">
              Last updated. Learn how we handle, protect, and respect your privacy and data across {product.shortName || product.name}.
            </p>

            <div className="pt-2 flex items-center gap-4 text-xs font-semibold">
              <Link
                href={`/products/${product.slug}`}
                className="inline-flex items-center gap-1.5 text-mainColor dark:text-emerald-400 hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to {product.shortName || product.name} Overview</span>
              </Link>
            </div>
          </div>
        </PageLayout>
      </div>

      {/* Main Privacy Policy Body */}
      <PageLayout>
        <div className="max-w-4xl mx-auto mt-10">
          <div className="relative rounded-3xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 p-7 sm:p-10 lg:p-12 shadow-xl">
            <BorderBeam size={220} duration={16} delay={0} />

            <div className="space-y-6">
              <div>{renderMarkdown(product.privacyPolicy)}</div>

              <div className="pt-8 mt-8 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Qubartech Data Security & Governance</span>
                </div>
                <div className="flex items-center gap-3">
                  <Link href="/contact" className="hover:text-mainColor transition">
                    Contact Privacy Team
                  </Link>
                  <span>•</span>
                  <Link href="/terms" className="hover:text-mainColor transition">
                    Terms of Service
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageLayout>
    </div>
  );
}
