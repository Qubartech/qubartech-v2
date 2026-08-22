import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import { ProductContent } from "@/components/products/ProductContent";
import { fetchAllProducts } from "@/lib/products";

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

export default async function Products() {
  const products = await fetchAllProducts();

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
