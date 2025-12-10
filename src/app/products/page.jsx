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

export default function Products() {
  return (
    <>
      <PageTitle title="Products" />
      <PageHeader
        title="Our Innovative Products"
        des="Discover solutions designed to enhance your productivity and
                transform your workflow."
      />
      <PageLayout>
        <ProductContent />
      </PageLayout>
    </>
  );
}
