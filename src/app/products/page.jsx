import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import { ProductContent } from "@/components/products/ProductContent";

export const metadata = {
  title: "Our Products - Qubartech | Software Solutions",
  description:
    "Discover Qubartech's innovative products and software solutions designed to enhance business productivity and efficiency.",
  alternates: {
    canonical: "https://qubartech.com/products",
  },
  openGraph: {
    title: "Products - Qubartech",
    description: "Innovative software products and solutions",
    url: "https://qubartech.com/products",
    type: "website",
  },
};

export const revalidate = 60; // Cache and revalidate every 60 seconds

async function getProducts() {
  const erpUrl = process.env.NEXT_PUBLIC_ERP_API_URL || "http://localhost:3000/api";
  try {
    const res = await fetch(`${erpUrl}/qubartech/products`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error("Failed to fetch");
    const json = await res.json();
    if (json && json.success && Array.isArray(json.data)) {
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
    console.error("Error fetching products from ERP, falling back to static json:", error);
  }
  return [];
}

export default async function Products() {
  const products = await getProducts();

  return (
    <>
      <PageTitle title="Products" />
      <PageHeader
        title="Our Innovative Products"
        des="Discover solutions designed to enhance your productivity and
                transform your workflow."
      />
      <PageLayout>
        <ProductContent products={products} />
      </PageLayout>
    </>
  );
}

