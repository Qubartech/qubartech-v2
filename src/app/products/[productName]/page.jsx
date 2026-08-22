import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageTitle from "@/components/pageTitle";
import PageLayout from "@/components/pageLayout";
import Header from "@/components/header/header";
import HaveQuestion from "@/components/haveQuestion";
import Faq from "@/components/faq";
import BorderBeam from "@/components/magicui/border-beam";
import { getProductBySlug, productsData } from "@/data/productsData";
import {
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Code2,
  Cpu,
  Layers,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Zap,
  Lock,
  Compass,
} from "lucide-react";

// Force dynamic so new products from ERP database update instantly
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const productName = resolvedParams?.productName;
  const product = await getProductData(productName);

  if (!product) {
    return {
      title: "Product Not Found - Qubartech",
      description: "The requested Qubartech software product could not be found.",
    };
  }

  const title = `${product.name} - ${product.shortName || "Software Solution"} | Qubartech`;
  const description = product.tagline || product.description;

  return {
    title,
    description,
    keywords: [
      product.name,
      product.shortName || product.name,
      product.category,
      ...(product.tags || []),
      "Qubartech Product",
      "AI Software",
      "Next.js App",
    ],
    openGraph: {
      title,
      description,
      url: `https://qubartech.com/products/${product.slug}`,
      siteName: "Qubartech",
      images: [
        {
          url: product.image || "https://qubartech.com/og-image.png",
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.image || "https://qubartech.com/og-image.png"],
    },
    alternates: {
      canonical: `https://qubartech.com/products/${product.slug}`,
    },
  };
}

async function getProductData(productName) {
  const erpUrl = process.env.NEXT_PUBLIC_ERP_API_URL;
  if (erpUrl) {
    try {
      const res = await fetch(`${erpUrl}/qubartech/products`, {
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        const json = await res.json();
        const found = json.data?.find(
          (p) =>
            (p.slug?.toLowerCase() === productName?.toLowerCase() ||
              p.id === productName) &&
            p.isActive !== false
        );
        if (found) {
          const p = found;
          let parsedFeatures = [];
          if (p.features) {
            parsedFeatures =
              typeof p.features === "string" ? JSON.parse(p.features) : p.features;
          }
          let parsedStats = [];
          if (p.stats) {
            parsedStats =
              typeof p.stats === "string" ? JSON.parse(p.stats) : p.stats;
          }
          let parsedTechStack = [];
          if (p.techStack) {
            parsedTechStack =
              typeof p.techStack === "string" ? JSON.parse(p.techStack) : p.techStack;
          }
          let parsedTags = [];
          if (p.tags) {
            parsedTags =
              typeof p.tags === "string" ? JSON.parse(p.tags) : p.tags;
          }

          return {
            id: p.id,
            slug: p.slug,
            name: p.name,
            shortName: p.shortName || p.name,
            tagline: p.tagline,
            description: p.description,
            category: p.category,
            badge: p.badge || "Live Product",
            icon: p.icon || "⚡",
            color: p.color || "from-emerald-500/20 to-teal-500/20",
            image: p.image || null,
            isNonProfit: Boolean(p.isNonProfit),
            tags: parsedTags,
            features: parsedFeatures,
            liveUrl: p.link || null,
            githubUrl: p.githubUrl || null,
            techStack: parsedTechStack,
            mission: p.mission || null,
            stats: parsedStats,
            detailsContent: p.detailsContent || null,
            status: p.status || "live",
            isActive: p.isActive,
          };
        }
      }
    } catch {
      // Fallback to local data
    }
  }

  const local = getProductBySlug(productName);
  if (local && (local.isActive === false || local.isActive === "false" || local.isActive === 0)) {
    return null;
  }
  return local;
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
  let inFaqSection = false;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced Code Block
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

    // Callout Alerts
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
      inFaqSection = false;
      blocks.push({ type: "h1", content: trimmed.replace(/^#\s+/, "") });
      i++;
      continue;
    }
    if (trimmed.startsWith("## ")) {
      const headingText = trimmed.replace(/^##\s+/, "");
      inFaqSection = /faq|frequently asked questions/i.test(headingText);
      blocks.push({ type: "h2", content: headingText });
      i++;
      continue;
    }
    if (trimmed.startsWith("### ")) {
      const headingText = trimmed.replace(/^###\s+/, "");
      const isFaq = inFaqSection || headingText.endsWith("?");
      blocks.push({ type: "h3", content: headingText, isFaq });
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
  if (!text || !text.trim()) return null;

  const blocks = parseMarkdownToBlocks(text);

  return blocks.map((block, idx) => {
    // 1. Headings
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
      if (block.isFaq) {
        return (
          <div
            key={idx}
            className="flex items-start gap-2.5 mt-6 mb-2 text-base sm:text-lg font-bold text-gray-900 dark:text-white"
          >
            <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-mainColor/10 text-mainColor dark:text-emerald-400 border border-mainColor/30 shrink-0 mt-0.5">
              FAQ
            </span>
            <span>{parseInline(block.content)}</span>
          </div>
        );
      }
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

    // 2. Callout / Alert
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

    // 3. Blockquote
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

    // 4. Code Block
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

    // 5. Bullet List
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

    // 6. Numbered List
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

    // 7. Horizontal Rule
    if (block.type === "hr") {
      return <hr key={idx} className="my-6 border-gray-200 dark:border-gray-800" />;
    }

    // 8. Standard Paragraph with line breaks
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

export default async function ProductDetailPage({ params }) {
  const resolvedParams = await params;
  const productName = resolvedParams?.productName;
  const product = await getProductData(productName);

  if (!product) {
    notFound();
  }

  const otherProducts = productsData
    .filter((p) => p.slug !== product.slug && p.isActive !== false)
    .slice(0, 4);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    operatingSystem: "Web, Android, iOS, Cross-Platform",
    applicationCategory: product.category || "BusinessApplication",
    description: product.description || product.tagline,
    url: `https://qubartech.com/products/${product.slug}`,
    image: product.image
      ? `https://qubartech.com${product.image}`
      : "https://qubartech.com/og-image.png",
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    author: {
      "@type": "Organization",
      name: "Qubartech",
      url: "https://qubartech.com",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://qubartech.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: "https://qubartech.com/products",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `https://qubartech.com/products/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <PageTitle title={`${product.name} - Product Details`} />

      {/* Structured Data JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      {/* Modern Minimal Hero Header */}
      <div className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20 border-b border-gray-200/80 dark:border-gray-800/80 bg-white dark:bg-[#070b14]">
        {/* Subtle glow mesh */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-mainColor/10 dark:bg-mainColor/5 rounded-full blur-[140px] pointer-events-none -z-10" />

        <PageLayout>
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-6 font-medium">
            <Link href="/" className="hover:text-mainColor transition">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-mainColor transition">
              Products
            </Link>
            <span>/</span>
            <span className="text-gray-900 dark:text-white font-semibold truncate">
              {product.shortName || product.name}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-5 text-left">
              {/* Categorical badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                {product.isNonProfit ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-wide">
                    <span>❤️</span> Non-Profit Initiative • 100% Free
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-mainColor/10 text-mainColor dark:text-emerald-400 border border-mainColor/25 text-xs font-bold uppercase tracking-wide">
                    <Sparkles className="w-3 h-3" />
                    <span>{product.badge || "Production Software"}</span>
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium border border-gray-200/60 dark:border-gray-700/60">
                  {product.category}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white leading-tight tracking-tight">
                {product.name}
              </h1>

              {/* Tagline */}
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 font-normal leading-relaxed">
                {product.tagline}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {product.liveUrl && (
                  <a
                    href={product.liveUrl}
                    target={product.liveUrl.startsWith("http") ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-mainColor via-indigo-600 to-purple-600 hover:shadow-lg hover:shadow-mainColor/25 transition-all text-xs sm:text-sm group cursor-pointer"
                  >
                    <span>Launch Live Application</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                )}

                <Link
                  href={`/products/${product.slug}/privacy`}
                  className="inline-flex items-center justify-center px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold hover:border-gray-400 hover:text-gray-900 dark:hover:text-white transition text-xs sm:text-sm"
                >
                  <Lock className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
                  <span>Privacy Policy</span>
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-4 py-3 rounded-xl border border-mainColor/30 bg-mainColor/5 text-mainColor dark:text-emerald-400 font-semibold hover:bg-mainColor/10 transition text-xs sm:text-sm"
                >
                  <span>Partner With Us</span>
                </Link>
              </div>

              {/* Tag chips */}
              {product.tags && product.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {product.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60 text-[10px] font-medium text-gray-600 dark:text-gray-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Right Card Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-3 sm:p-4">
                <BorderBeam size={220} duration={14} delay={0} />

                <div className={`relative h-60 sm:h-72 w-full rounded-xl overflow-hidden bg-gradient-to-br ${product.color} flex items-center justify-center`}>
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      priority
                    />
                  ) : (
                    <div className="text-7xl opacity-40">{product.icon}</div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />

                  {/* Overlay Badge */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border border-white/40 dark:border-gray-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{product.icon}</span>
                      <div>
                        <div className="font-bold text-gray-900 dark:text-white text-xs">
                          {product.shortName || product.name}
                        </div>
                        <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                          {product.isNonProfit ? "Free Public Service" : "Active Production Product"}
                        </div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-[10px] border border-emerald-500/20">
                      Live
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </PageLayout>
      </div>

      <PageLayout>
        <div className="py-12 md:py-16 space-y-12">
          {/* Key Metrics Grid */}
          {product.stats && product.stats.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {product.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm text-center hover:border-mainColor/40 transition duration-200"
                >
                  <div className="text-2xl sm:text-3xl font-black text-mainColor dark:text-emerald-400 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-gray-600 dark:text-gray-300 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Non-Profit Special Banner */}
          {product.isNonProfit && (
            <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 border border-emerald-500/30 text-left relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-xl shrink-0 shadow-md">
                  ❤️
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                    Non-Profit Initiative & Sadaqah Jariyah
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed max-w-4xl">
                    Al-Quran Kareem is engineered, hosted, and maintained by <strong>QubarTech</strong> as a 100% free continuous charity (Sadaqah Jariyah). There are zero advertisements, zero paywalls, zero data tracking, and zero commercial sponsorships.
                  </p>
                  <div className="pt-1">
                    <a
                      href={product.liveUrl || "https://alquran.qubartech.com/"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <span>Open Al-Quran Platform</span>
                      <span>→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Main Content & Specs Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Main Content */}
            <div className="lg:col-span-8 space-y-8">
              {/* Product Overview Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm space-y-4">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Compass className="w-5 h-5 text-mainColor dark:text-emerald-400" />
                  <span>Overview & Architecture</span>
                </h3>
                <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                  {product.description}
                </p>
                {product.mission && (
                  <div className="pt-3 border-t border-gray-100 dark:border-gray-800 text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                    {product.mission}
                  </div>
                )}
              </div>

              {/* Core Features Grid */}
              {product.features && product.features.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Zap className="w-5 h-5 text-mainColor dark:text-emerald-400" />
                    <span>Key Capabilities & Features</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {product.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm space-y-1.5 hover:border-mainColor/40 transition duration-200"
                      >
                        <div className="text-xl">{feat.icon || "✓"}</div>
                        <h4 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
                          {feat.title || feat}
                        </h4>
                        {feat.desc && (
                          <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                            {feat.desc}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Markdown Documentation & Architecture */}
              {product.detailsContent && (
                <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm space-y-4">
                  <div>{renderMarkdown(product.detailsContent)}</div>
                </div>
              )}
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-4 space-y-6 sticky top-24">
              {/* Tech Stack Card */}
              {product.techStack && product.techStack.length > 0 && (
                <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm space-y-3.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                    <Code2 className="w-4 h-4 text-mainColor" />
                    <span>Engineering Stack</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {product.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium border border-gray-200/60 dark:border-gray-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Launch Card */}
              {product.liveUrl && (
                <div className="p-6 rounded-2xl bg-gradient-to-br from-mainColor/10 via-indigo-500/10 to-purple-500/10 border border-mainColor/30 text-center space-y-3 shadow-md">
                  <div className="text-2xl">🚀</div>
                  <h4 className="text-base font-bold text-gray-900 dark:text-white">
                    Experience {product.shortName || product.name}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    Test the live deployment in action or integrate it into your operational workflow.
                  </p>
                  <a
                    href={product.liveUrl}
                    target={product.liveUrl.startsWith("http") ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-mainColor to-indigo-600 hover:shadow-md transition-all cursor-pointer"
                  >
                    <span>Open Live Application</span>
                    <span>↗</span>
                  </a>
                </div>
              )}

              {/* Other Products Switcher */}
              <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-mainColor" />
                  <span>Other Products</span>
                </h4>
                <div className="space-y-1.5">
                  {otherProducts.map((op) => (
                    <Link
                      key={op.id}
                      href={`/products/${op.slug}`}
                      className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/50 dark:border-gray-700/50 flex items-center justify-between text-xs font-semibold text-gray-800 dark:text-gray-200 hover:text-mainColor dark:hover:text-emerald-400 transition"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span>{op.icon}</span>
                        <span className="truncate">{op.shortName || op.name}</span>
                      </span>
                      <span className="text-gray-400">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <HaveQuestion />
          <Faq />
        </div>
      </PageLayout>
    </>
  );
}
