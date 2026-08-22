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

export const revalidate = 60; // Cache and revalidate every 60 seconds

async function getProducts() {
  const erpUrl = process.env.NEXT_PUBLIC_ERP_API_URL;
  if (!erpUrl) return productsData;

  try {
    const res = await fetch(`${erpUrl}/qubartech/products`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error("Failed to fetch");
    const json = await res.json();
    if (json && json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data
        .filter((p) => p.isActive && p.hasProjectManagement !== false)
        .map((p) => {
          let parsedFeatures = [];
          try {
            parsedFeatures = p.features ? (p.features.startsWith('[') ? JSON.parse(p.features) : p.features.split(',').map(s => s.trim())) : [];
          } catch {
            parsedFeatures = p.features ? p.features.split(',').map(s => s.trim()) : [];
          }

          let parsedTags = [];
          try {
            parsedTags = p.tags ? (p.tags.startsWith('[') ? JSON.parse(p.tags) : p.tags.split(',').map(s => s.trim())) : [];
          } catch {
            parsedTags = p.tags ? p.tags.split(',').map(s => s.trim()) : [];
          }

          return {
            id: p.id,
            slug: p.slug || p.id.toString(),
            name: p.name,
            category: p.category,
            description: p.description,
            features: parsedFeatures,
            icon: p.icon,
            color: p.color,
            tags: parsedTags,
            image: p.image,
            link: p.link,
            status: p.status,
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
