import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import { ProductContent } from "@/components/products/ProductContent";
import { productsData } from "@/data/productsData";

export const metadata = {
  title: "Our Products & Non-Profit Initiatives - Qubartech",
  description:
    "Discover Qubartech's software products, productivity suites, and non-profit initiatives including Al-Quran Kareem digital platform.",
  alternates: {
    canonical: "https://qubartech.com/products",
  },
  openGraph: {
    title: "Products & Non-Profit Initiatives - Qubartech",
    description: "Innovative software products, productivity tools, and community initiatives.",
    url: "https://qubartech.com/products",
    type: "website",
  },
};

export const dynamic = "force-dynamic";

function isItemActive(p) {
  if (p.isActive === false || p.isActive === "false" || p.isActive === 0) return false;
  if (p.isActive === true || p.isActive === "true" || p.isActive === 1) return true;
  return p.isActive !== undefined ? Boolean(p.isActive) : true;
}

function hasProjectMgmt(p) {
  if (p.hasProjectManagement === false || p.hasProjectManagement === "false" || p.hasProjectManagement === 0) return false;
  return true;
}

async function getProducts() {
  const erpUrl = process.env.NEXT_PUBLIC_ERP_API_URL;
  if (!erpUrl) return productsData;

  try {
    const res = await fetch(`${erpUrl}/qubartech/products?active=true`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch");
    const json = await res.json();
    if (json && json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data
        .filter((p) => isItemActive(p) && hasProjectMgmt(p))
        .map((p) => {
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
            link: p.link || null,
            githubUrl: p.githubUrl || null,
            techStack: parsedTechStack,
            mission: p.mission || null,
            stats: parsedStats,
            detailsContent: p.detailsContent || null,
            status: p.status || "live",
            hasDetails: p.hasDetails ?? true,
            hasPrivacy: p.hasPrivacy ?? true,
          };
        });
    }
  } catch (error) {
    // Fallback to local products data
  }
  return productsData;
}

export default async function Products() {
  const products = await getProducts();

  return (
    <>
      <PageTitle title="Products & Community Initiatives" />
      <PageHeader
        title="Our In-House Products & Initiatives"
        des="Explore our suite of modern productivity tools, educational applications, and non-profit community platforms built with care."
      />
      <PageLayout>
        <ProductContent products={products} />
      </PageLayout>
    </>
  );
}
