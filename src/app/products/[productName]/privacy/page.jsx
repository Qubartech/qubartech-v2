import React from "react";
import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import { notFound } from "next/navigation";

export const revalidate = 60; // revalidate every 60 seconds

async function getProductPrivacy(productName) {
  const erpUrl = process.env.NEXT_PUBLIC_ERP_API_URL || "http://localhost:3000/api";
  try {
    const res = await fetch(`${erpUrl}/qubartech/products/${productName}/privacy`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    if (json && json.success && json.data) {
      return json.data;
    }
  } catch (error) {
    console.error("Error fetching product privacy policy from ERP:", error);
  }
  return null;
}

export async function generateMetadata({ params }) {
  const { productName } = await params;
  const product = await getProductPrivacy(productName);
  
  if (!product) {
    return {
      title: "Privacy Policy - QubarTech Products",
      description: "Product privacy policy information.",
    };
  }

  const displayName = product.name;
  return {
    title: `${displayName} Privacy Policy - QubarTech`,
    description: `Privacy policy and data usage details for ${displayName} by QubarTech.`,
    alternates: {
      canonical: `https://qubartech.com/products/${productName}/privacy`,
    },
  };
}

function parseInline(text) {
  if (!text) return "";
  
  const regex = /(\*\*.*?\*\*|\*[^*]+?\*|\`.*?\`|\[.*?\]\(.*?\))/g;
  const parts = text.split(regex);
  
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      const innerText = part.slice(2, -2);
      return (
        <strong key={idx} className="font-bold text-slate-800 dark:text-slate-200">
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
        <code key={idx} className="text-xs font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded text-rose-600 dark:text-rose-400">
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
            className="text-sky-500 hover:underline dark:text-cyan-400"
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
  if (!text) return <p className="text-slate-500 italic">No policy content configured.</p>;
  
  const blocks = text.split(/\n\s*\n/);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("### ")) {
      return (
        <h4 key={idx} className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-6 mb-2">
          {parseInline(trimmed.replace(/^###\s+/, ""))}
        </h4>
      );
    }
    if (trimmed.startsWith("## ")) {
      return (
        <h3 key={idx} className="text-xl font-bold text-slate-905 dark:text-white mt-8 mb-3">
          {parseInline(trimmed.replace(/^##\s+/, ""))}
        </h3>
      );
    }
    if (trimmed.startsWith("# ")) {
      return (
        <h2 key={idx} className="text-2xl font-black tracking-tight text-slate-900 dark:text-white mt-10 mb-4">
          {parseInline(trimmed.replace(/^#\s+/, ""))}
        </h2>
      );
    }

    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const items = trimmed.split(/\n[-*]\s+/).map(item => item.replace(/^[-*]\s+/, ""));
      return (
        <ul key={idx} className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-400 my-4">
          {items.map((item, itemIdx) => (
            <li key={itemIdx}>{parseInline(item)}</li>
          ))}
        </ul>
      );
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = trimmed.split(/\n\d+\.\s+/).map(item => item.replace(/^\d+\.\s+/, ""));
      return (
        <ol key={idx} className="list-decimal pl-6 space-y-2 text-slate-600 dark:text-slate-400 my-4">
          {items.map((item, itemIdx) => (
            <li key={itemIdx}>{parseInline(item)}</li>
          ))}
        </ol>
      );
    }

    return (
      <p key={idx} className="text-base leading-relaxed text-slate-600 dark:text-slate-400 mb-4 whitespace-pre-line">
        {parseInline(trimmed)}
      </p>
    );
  });
}

export default async function ProductPrivacyPage({ params }) {
  const { productName } = await params;
  const product = await getProductPrivacy(productName);

  if (!product) {
    notFound();
  }

  return (
    <div className="pb-20">
      <PageTitle title={`${product.name} Privacy Policy`} />
      <PageHeader
        title={product.name}
        des={`Last updated. Learn how we handle, protect, and use your data in ${product.name}.`}
      />

      <PageLayout>
        <div className="mx-auto max-w-4xl space-y-8 rounded-[2rem] bg-white p-6 sm:p-10 lg:p-14 shadow-[0_2px_20px_rgba(0,0,0,0.04)] ring-1 ring-slate-200/50 dark:bg-[#202738] dark:ring-white/5 dark:shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
          <div className="prose dark:prose-invert max-w-none">
            {renderMarkdown(product.privacyPolicy)}
          </div>
        </div>
      </PageLayout>
    </div>
  );
}
