import React from "react";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { productsData, getProductBySlug } from "@/data/productsData";
import BorderBeam from "@/components/magicui/border-beam";
import HaveQuestion from "@/components/haveQuestion";
import Faq from "@/components/faq";

export const dynamic = "force-dynamic";

async function getProduct(productName) {
  const erpUrl = process.env.NEXT_PUBLIC_ERP_API_URL;
  if (erpUrl) {
    try {
      const res = await fetch(`${erpUrl}/qubartech/products/${productName}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const json = await res.json();
        if (json && json.success && json.data) {
          const p = json.data;

          if (p.isActive === false || p.isActive === "false" || p.isActive === 0) {
            return null;
          }

          let parsedFeatures = [];
          try {
            parsedFeatures = p.features
              ? p.features.startsWith("[")
                ? JSON.parse(p.features)
                : p.features.split(",").map((s) => s.trim())
              : [];
          } catch {
            parsedFeatures = p.features ? p.features.split(",").map((s) => s.trim()) : [];
          }

          let parsedTags = [];
          try {
            parsedTags = p.tags
              ? p.tags.startsWith("[")
                ? JSON.parse(p.tags)
                : p.tags.split(",").map((s) => s.trim())
              : [];
          } catch {
            parsedTags = p.tags ? p.tags.split(",").map((s) => s.trim()) : [];
          }

          let parsedTechStack = [];
          try {
            parsedTechStack = p.techStack
              ? p.techStack.startsWith("[")
                ? JSON.parse(p.techStack)
                : p.techStack.split(",").map((s) => s.trim())
              : [];
          } catch {
            parsedTechStack = p.techStack ? p.techStack.split(",").map((s) => s.trim()) : [];
          }

          let parsedStats = [];
          try {
            parsedStats = p.stats
              ? p.stats.startsWith("[")
                ? JSON.parse(p.stats)
                : []
              : [];
          } catch {
            parsedStats = [];
          }

          return {
            id: p.id,
            slug: p.slug || p.id.toString(),
            name: p.name,
            shortName: p.shortName || p.name,
            tagline: p.tagline || p.description,
            badge: p.badge || (p.isNonProfit ? "❤️ Non-Profit Initiative" : "Product Showcase"),
            isNonProfit: Boolean(p.isNonProfit),
            category: p.category || "Software",
            description: p.description || "",
            features: parsedFeatures,
            icon: p.icon || "📦",
            color: p.color || "from-blue-600 to-indigo-600",
            coverGradient: p.coverGradient || "from-slate-950 via-indigo-950 to-gray-950",
            tags: parsedTags,
            image: p.image || null,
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
      // Fallback to local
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

  const regex = /(\*\*.*?\*\*|\*[^*]+?\*|\`.*?\`|\[.*?\]\(.*?\))/g;
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      const innerText = part.slice(2, -2);
      return (
        <strong key={idx} className="font-bold text-gray-900 dark:text-white">
          {parseInline(innerText)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      const innerText = part.slice(1, -1);
      return (
        <em key={idx} className="italic">
          {parseInline(innerText)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      const innerText = part.slice(1, -1);
      return (
        <code key={idx} className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-emerald-600 dark:text-emerald-400">
          {innerText}
        </code>
      );
    }
    if (part.startsWith("[") && part.includes("](")) {
      const match = part.match(/\[(.*?)\]\((.*?)\)/);
      if (match) {
        const linkText = match[1];
        const url = match[2];
        return (
          <a
            key={idx}
            href={url}
            className="text-mainColor hover:underline dark:text-emerald-400 font-semibold"
            target="_blank"
            rel="noreferrer"
          >
            {parseInline(linkText)}
          </a>
        );
      }
    }
    return part;
  });
}

function renderMarkdown(text) {
  if (!text) return null;

  const blocks = text.split(/\n\s*\n/);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("### ")) {
      return (
        <h4 key={idx} className="text-lg font-bold text-gray-900 dark:text-white mt-6 mb-2">
          {parseInline(trimmed.replace(/^###\s+/, ""))}
        </h4>
      );
    }
    if (trimmed.startsWith("## ")) {
      return (
        <h3 key={idx} className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-3">
          {parseInline(trimmed.replace(/^##\s+/, ""))}
        </h3>
      );
    }
    if (trimmed.startsWith("# ")) {
      return (
        <h2 key={idx} className="text-2xl font-black tracking-tight text-gray-900 dark:text-white mt-8 mb-4">
          {parseInline(trimmed.replace(/^#\s+/, ""))}
        </h2>
      );
    }

    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const items = trimmed.split(/\n[-*]\s+/).map((item) => item.replace(/^[-*]\s+/, ""));
      return (
        <ul key={idx} className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300 my-4 text-sm sm:text-base">
          {items.map((item, itemIdx) => (
            <li key={itemIdx}>{parseInline(item)}</li>
          ))}
        </ul>
      );
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = trimmed.split(/\n\d+\.\s+/).map((item) => item.replace(/^\d+\.\s+/, ""));
      return (
        <ol key={idx} className="list-decimal pl-6 space-y-2 text-gray-600 dark:text-gray-300 my-4 text-sm sm:text-base">
          {items.map((item, itemIdx) => (
            <li key={itemIdx}>{parseInline(item)}</li>
          ))}
        </ol>
      );
    }

    return (
      <p key={idx} className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300 mb-4 whitespace-pre-line">
        {parseInline(trimmed)}
      </p>
    );
  });
}

export async function generateMetadata({ params }) {
  const { productName } = await params;
  const product = await getProduct(productName);

  if (!product) {
    return {
      title: "Product Not Found - Qubartech",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: `${product.name} - Qubartech Products`,
    description: product.tagline || product.description,
    alternates: {
      canonical: `https://qubartech.com/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} - Qubartech Products`,
      description: product.tagline || product.description,
      url: `https://qubartech.com/products/${product.slug}`,
      type: "website",
    },
  };
}

export function generateStaticParams() {
  return productsData.map((p) => ({
    productName: p.slug,
  }));
}

export default async function ProductDetailPage({ params }) {
  const { productName } = await params;
  const product = await getProduct(productName);

  if (!product) {
    notFound();
  }

  const otherProducts = productsData.filter((p) => p.slug !== product.slug);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    operatingSystem: "Web, Android, iOS, Cross-Platform",
    applicationCategory: product.category || "BusinessApplication",
    description: product.description || product.tagline,
    url: `https://qubartech.com/products/${product.slug}`,
    image: product.image ? `https://qubartech.com${product.image}` : "https://qubartech.com/og-image.png",
    offers: {
      "@type": "Offer",
      price: product.isNonProfit ? "0.00" : "0.00",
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

      {/* Structured Data JSON-LD for Google Rich Results */}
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

      {/* Hero Header */}
      <div className={`relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-[#080d1a] dark:via-[#0c1427] dark:to-[#090e1a]`}>
        {/* Glow ambient background */}
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-mainColor/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

        <PageLayout>
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs md:text-sm text-gray-500 dark:text-gray-400 mb-6 font-medium">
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
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                {product.isNonProfit ? (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-wide">
                    <span>❤️</span> Non-Profit Initiative • 100% Free & Ad-Free
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-mainColor/10 text-mainColor dark:text-emerald-400 border border-mainColor/25 text-xs font-bold uppercase tracking-wide">
                    {product.badge || "Product Showcase"}
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-gray-200/80 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium">
                  {product.category}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight">
                {product.name}
              </h1>

              {/* Tagline */}
              <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300 font-medium leading-relaxed">
                {product.tagline}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                {product.liveUrl && (
                  <a
                    href={product.liveUrl}
                    target={product.liveUrl.startsWith("http") ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-mainColor via-emerald-600 to-indigo-600 hover:shadow-xl hover:shadow-mainColor/25 hover:-translate-y-0.5 transition-all text-sm group"
                  >
                    <span>Launch Live Application</span>
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}

                <Link
                  href={`/products/${product.slug}/privacy`}
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 text-gray-700 dark:text-gray-300 font-semibold hover:border-gray-400 hover:text-gray-900 dark:hover:text-white transition text-sm"
                >
                  <span>Privacy Policy</span>
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-2xl border border-mainColor/30 bg-mainColor/5 text-mainColor dark:text-emerald-400 font-semibold hover:bg-mainColor/10 transition text-sm"
                >
                  <span>Partner With Us</span>
                </Link>
              </div>

              {/* Tag chips */}
              {product.tags && product.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {product.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 text-[11px] font-medium text-gray-600 dark:text-gray-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Right Card / Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 sm:p-5">
                <BorderBeam size={260} duration={12} delay={0} />

                <div className={`relative h-64 sm:h-72 md:h-80 w-full rounded-2xl overflow-hidden bg-gradient-to-br ${product.color} flex items-center justify-center`}>
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      priority
                    />
                  ) : (
                    <div className="text-8xl opacity-30">{product.icon}</div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />

                  {/* Overlay Badge */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border border-white/40 dark:border-gray-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{product.icon}</span>
                      <div>
                        <div className="font-bold text-gray-900 dark:text-white text-xs">
                          {product.shortName || product.name}
                        </div>
                        <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                          {product.isNonProfit ? "100% Free Public Initiative" : "Active Production Product"}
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
        <div className="py-12 md:py-16 space-y-14">
          {/* Key Statistics Grid */}
          {product.stats && product.stats.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {product.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm text-center hover:-translate-y-1 transition duration-300"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-mainColor dark:text-emerald-400">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Non-Profit Special Banner (For Al-Quran Kareem) */}
          {product.isNonProfit && (
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-500/15 via-teal-500/15 to-cyan-500/15 border border-emerald-500/30 text-left relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-2xl flex-shrink-0 shadow-lg shadow-emerald-500/30">
                  ❤️
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    Non-Profit Initiative & Sadaqah Jariyah
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed max-w-4xl">
                    Al-Quran Kareem is developed, hosted, and maintained by <strong>QubarTech</strong> as a 100% free community project and continuous charity (Sadaqah Jariyah). There are zero advertisements, zero paywalls, zero data tracking, and zero commercial sponsorships. We encourage everyone to use, share, and benefit from this platform freely.
                  </p>
                  <div className="pt-2">
                    <a
                      href={product.liveUrl || "https://alquran.qubartech.com/"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <span>Open Al-Quran Platform</span>
                      <span>→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Detailed Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-xl space-y-4">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Product Overview & Mission
                </h3>
                <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                  {product.description}
                </p>
                {product.mission && (
                  <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed font-normal pt-2 border-t border-gray-100 dark:border-gray-800">
                    {product.mission}
                  </p>
                )}
              </div>

              {/* Core Features Grid */}
              {product.features && product.features.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Key Capabilities & Features
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {product.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm space-y-2 hover:border-mainColor/40 transition duration-200"
                      >
                        <div className="text-2xl">{feat.icon || "✓"}</div>
                        <h4 className="text-base font-bold text-gray-900 dark:text-white">
                          {feat.title || feat}
                        </h4>
                        {feat.desc && (
                          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                            {feat.desc}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Extended Markdown Details / Architecture */}
              {product.detailsContent && (
                <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-xl space-y-4">
                  <div className="prose dark:prose-invert max-w-none">
                    {renderMarkdown(product.detailsContent)}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Details */}
            <div className="lg:col-span-4 space-y-6">
              {/* Tech Stack Card */}
              {product.techStack && product.techStack.length > 0 && (
                <div className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-xl space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Built With Modern Tech
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {product.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Launch Action Card */}
              {product.liveUrl && (
                <div className="p-6 rounded-3xl bg-gradient-to-br from-mainColor/10 via-indigo-500/10 to-purple-500/10 border border-mainColor/30 text-center space-y-4 shadow-xl">
                  <div className="text-3xl">🚀</div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                    Experience {product.shortName || product.name}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Try the live product in action or integrate it into your daily workflow.
                  </p>
                  <a
                    href={product.liveUrl}
                    target={product.liveUrl.startsWith("http") ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-mainColor to-indigo-600 hover:shadow-lg transition-all"
                  >
                    <span>Open Live Application</span>
                    <span>↗</span>
                  </a>
                </div>
              )}

              {/* More Products Links */}
              <div className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-xl space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Explore Other Products
                </h4>
                <div className="space-y-2">
                  {otherProducts.map((op) => (
                    <Link
                      key={op.id}
                      href={`/products/${op.slug}`}
                      className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between text-xs font-semibold text-gray-800 dark:text-gray-200 hover:text-mainColor dark:hover:text-emerald-400 transition"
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
