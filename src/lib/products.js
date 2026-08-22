const ERP_BASE = process.env.NEXT_PUBLIC_ERP_API_URL || "http://localhost:3001/api";

function parseFeatures(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw);
    } catch {
      return raw
        .split(/,|\n/)
        .map((s) => s.trim())
        .filter(Boolean)
        .map((title) => ({ title, desc: "", icon: "✓" }));
    }
  }
  return [];
}

function parseStats(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }
  return [];
}

function parseArrayField(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw);
    } catch {
      return raw
        .split(/,|\n/)
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return [];
}

export function transformProduct(p) {
  if (!p) return null;
  return {
    id: p.id,
    slug: p.slug?.toLowerCase().trim() || p.id.toString(),
    name: p.name || "",
    shortName: p.shortName || p.name || "",
    tagline: p.tagline || p.description || "",
    badge: p.badge || (p.isNonProfit ? "❤️ Non-Profit Initiative" : "Live Product"),
    isNonProfit: Boolean(p.isNonProfit),
    category: p.category || "Software",
    description: p.description || "",
    features: parseFeatures(p.features),
    icon: p.icon || "⚡",
    color: p.color || "from-emerald-600 via-teal-600 to-cyan-700",
    coverGradient: p.coverGradient || "from-slate-950 via-indigo-950 to-gray-950",
    tags: parseArrayField(p.tags),
    image: p.image || null,
    liveUrl: p.link || null,
    link: p.link || null,
    githubUrl: p.githubUrl || null,
    techStack: parseArrayField(p.techStack),
    mission: p.mission || null,
    stats: parseStats(p.stats),
    detailsContent: p.detailsContent || null,
    privacyPolicy: p.privacyPolicy || null,
    status: p.status || "live",
    isActive: p.isActive !== false && p.isActive !== "false" && p.isActive !== 0,
    hasProjectManagement: p.hasProjectManagement !== false && p.hasProjectManagement !== "false",
    hasDetails: p.hasDetails ?? true,
    hasPrivacy: p.hasPrivacy ?? true,
  };
}

export async function fetchAllProducts() {
  try {
    const res = await fetch(`${ERP_BASE}/qubartech/products`, {
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
    });
    if (res.ok) {
      const json = await res.json();
      if (json && json.success && Array.isArray(json.data)) {
        return json.data
          .map(transformProduct)
          .filter((p) => p && p.isActive);
      }
    }
  } catch (error) {
    console.error("Failed to fetch products from ERP:", error);
  }
  return [];
}

export async function fetchProductBySlug(slug) {
  if (!slug) return null;
  const cleanTarget = slug.toLowerCase().trim();
  const all = await fetchAllProducts();
  return (
    all.find(
      (p) =>
        p.slug === cleanTarget ||
        p.id === cleanTarget ||
        (cleanTarget === "pkosh" && p.slug === "pickosh") ||
        (cleanTarget === "pickosh" && p.slug === "pickosh") ||
        (cleanTarget === "al-quran-kareem" && p.slug === "alquran") ||
        p.name.toLowerCase().replace(/[^a-z0-9]/g, "-").includes(cleanTarget)
    ) || null
  );
}
