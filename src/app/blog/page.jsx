"use client";
import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import BlogCard from "@/components/BlogCard";
import blogList from "@/utils/blogList.json";
import { Fade } from "react-awesome-reveal";

export default function Blog() {
  return (
    <>
      <PageTitle title="Blog" />
      <PageHeader title="Latest Articles & Insights" des="Explore in-depth articles on Android development, Kotlin, and
                software engineering best practices." />
      <PageLayout>
        <div className="py-12 md:py-16 lg:py-20">
          <Fade cascade damping={0.1} triggerOnce>
            {/* Blogs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
              {blogList.map((blog, index) => (
                <BlogCard key={blog.id} blog={blog} index={index} />
              ))}
            </div>

            {/* CTA Section */}
            <div className="mt-16 md:mt-20 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-mainColor/10 to-blue-500/10 dark:from-mainColor/20 dark:to-blue-500/20 border border-mainColor/20 dark:border-mainColor/30 text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Read More on Our Blog
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
                Visit our full blog at blog.qubartech.com for more articles on
                Android, Kotlin, and software development.
              </p>
              <a
                href="https://blog.qubartech.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-mainColor to-blue-500 hover:shadow-lg transition-all duration-300"
              >
                Visit Full Blog
              </a>
            </div>
          </Fade>
        </div>
      </PageLayout>
    </>
  );
}
