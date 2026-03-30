import { fetchHashnodeBlogs } from "@/lib/hasnodeAPI";

/**
 * GET /api/blogs
 * Fetch blog posts from Hasnode with caching
 * Query params: limit (default: 10, max: 50)
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    // Validate limit
    if (limit < 1 || limit > 50) {
      return Response.json(
        { error: "Limit must be between 1 and 50" },
        { status: 400 }
      );
    }

    const blogs = await fetchHashnodeBlogs(limit);

    return Response.json(
      {
        success: true,
        count: blogs.length,
        data: blogs,
        timestamp: new Date().toISOString(),
      },
      {
        status: 200,
        headers: {
          // ISR Cache Strategy
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
          "CDN-Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
          "X-Content-Type-Options": "nosniff",
        },
      }
    );
  } catch (error) {
    console.error("Error in /api/blogs:", error);
    
    // Return error response but don't throw
    // This allows client-side fallback to work
    return Response.json(
      {
        success: false,
        error: error.message || "Failed to fetch blogs from Hasnode",
        count: 0,
        data: [],
        timestamp: new Date().toISOString(),
      },
      { 
        status: 500,
        headers: {
          // Short cache on errors to retry quickly
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  }
}
