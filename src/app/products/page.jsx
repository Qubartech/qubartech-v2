"use client";
import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import ProductCard from "@/components/ProductCard";
import productsList from "@/utils/productsList.json";
import { Fade } from "react-awesome-reveal";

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
        <div className="py-12 md:py-16 lg:py-20">
          <Fade cascade damping={0.1} triggerOnce>
            {/* Section intro */}
            

            {/* Products - One by one with alternating layout */}
            <div className="max-w-6xl mx-auto">
              {productsList.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>

            {/* CTA Section */}
            <div className="mt-20 md:mt-28 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-mainColor/10 to-blue-500/10 dark:from-mainColor/20 dark:to-blue-500/20 border border-mainColor/20 dark:border-mainColor/30 text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
                Experience the power of our products today.
              </p>
              <button className="px-8 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-mainColor to-blue-500 hover:shadow-lg transition-all duration-300 inline-block">
                Get Started Now
              </button>
            </div>
          </Fade>
        </div>
      </PageLayout>
    </>
  );
}
