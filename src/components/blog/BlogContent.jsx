"use client";
import { useEffect, useState } from "react";
import BlogCard from "@/components/BlogCard";
import blogList from "@/utils/blogList.json";
import { Fade } from "react-awesome-reveal";

export function BlogContent() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        setLoading(true);
        setError(null);
        setIsFallback(false);

        const response = await fetch("/api/blogs?limit=9", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch blogs");
        }

        const data = await response.json();
        if (data.data && data.data.length > 0) {
          setBlogs(data.data);
          setError(null);
        } else {
          throw new Error("No blogs received");
        }
      } catch (err) {
        console.error(
          "Error fetching Hasnode blogs, falling back to static list:",
          err,
        );
        // Fallback to static blog list
        setBlogs(blogList.slice(0, 9));
        setIsFallback(true);
        setError(null);
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  return (
    <div className="py-12 md:py-16 lg:py-20">
      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center min-h-96">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-mainColor"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Loading blogs...
            </p>
          </div>
        </div>
      )}

      {/* Fallback Banner */}
      {isFallback && !loading && (
        <div className="mb-8 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
          <p className="text-amber-700 dark:text-amber-300 text-sm flex items-center">
            <span className="inline-block w-2 h-2 rounded-full bg-amber-500 mr-2"></span>
            Showing cached blogs - live blog feed temporarily unavailable
          </p>
        </div>
      )}

      {/* Blogs Grid */}
      {!loading && blogs.length > 0 && (
        <Fade cascade damping={0.1} triggerOnce>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
            {blogs.map((blog, index) => (
              <BlogCard key={blog.id} blog={blog} index={index} />
            ))}
          </div>
        </Fade>
      )}

      {/* Empty State */}
      {!loading && blogs.length === 0 && !error && (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">
            No blogs available at the moment.
          </p>
        </div>
      )}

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
    </div>
  );
}
