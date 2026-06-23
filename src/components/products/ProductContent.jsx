"use client";
import ProductCard from "@/components/ProductCard";
import productsList from "@/utils/productsList.json";
import { Fade } from "react-awesome-reveal";
import Faq from "../faq";

export function ProductContent({ products }) {
  const listToRender = products && products.length > 0 ? products : productsList;

  return (
    <div className="pt-12 md:pt-12 lg:py-20">
      <Fade cascade damping={0.1} triggerOnce>
        {/* Products Showcase */}
        <div className="space-y-12 md:space-y-16 lg:space-y-20">
          {listToRender.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 md:mt-20 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-mainColor/10 to-blue-500/10 dark:from-mainColor/20 dark:to-blue-500/20 border border-mainColor/20 dark:border-mainColor/30 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Explore Our Full Product Suite
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            Discover all our innovative solutions designed to transform your business and enhance
            productivity.
          </p>
          <a
            href="https://qubartech.com/products"
            className="inline-block px-8 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-mainColor to-blue-500 hover:shadow-lg transition-all duration-300"
          >
            View All Products
          </a>
        </div>
      </Fade>

      <Faq />
    </div>
  );
}
