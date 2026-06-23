/**
 * Hasnode API utility for fetching blog posts
 * Uses GraphQL to query the Hasnode API
 */

const HASNODE_GRAPHQL_URL = "https://gql.hashnode.com";
const BLOG_HOSTNAME = "blog.qubartech.com";

/**
 * Fetch blogs from Hasnode GraphQL API
 * @param {number} limit - Number of blogs to fetch (default: 10)
 * @returns {Promise<Array>} - Array of blog posts
 */
export async function fetchHashnodeBlogs(limit = 10) {
  const query = `
    query {
      publication(host: "${BLOG_HOSTNAME}") {
        title
        posts(first: ${limit}) {
          edges {
            node {
              id
              title
              brief
              coverImage {
                url
              }
              author {
                name
                profilePicture
              }
              publishedAt
              readTimeInMinutes
              slug
              url
              tags {
                name
              }
            }
          }
        }
      }
    }
  `;

  try {
    const headers = {
      "Content-Type": "application/json",
    };
    if (process.env.HASHNODE_TOKEN) {
      headers["Authorization"] = process.env.HASHNODE_TOKEN.startsWith("Bearer ")
        ? process.env.HASHNODE_TOKEN
        : `Bearer ${process.env.HASHNODE_TOKEN}`;
    }

    const response = await fetch(HASNODE_GRAPHQL_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({ query }),
      next: { revalidate: 3600 }, // Revalidate every hour
    });

    const data = await response.json();

    // Log response for debugging
    if (!response.ok || data.errors) {
      console.error("Hasnode API Response:", {
        status: response.status,
        statusText: response.statusText,
        errors: data.errors,
        query: query,
      });
    }

    if (!response.ok) {
      throw new Error(
        `Hasnode API error: ${response.status} - ${data.errors?.[0]?.message || response.statusText}`
      );
    }

    if (data.errors) {
      console.error("Hasnode GraphQL errors:", data.errors);
      throw new Error(data.errors[0]?.message || "Failed to fetch blogs from Hasnode");
    }

    // Transform Hasnode data to match our blog structure
    const blogs = data.data.publication.posts.edges.map((edge, index) => {
      const post = edge.node;
      return {
        id: post.id || index + 1,
        title: post.title,
        author: post.author.name,
        authorUrl: `https://hashnode.com/@${post.author.name.toLowerCase().replace(/\s+/g, "")}`,
        url: post.url,
        category: post.tags?.[0]?.name || "General",
        readTime: `${post.readTimeInMinutes} min read`,
        image:
          post.coverImage?.url ||
          "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
        description: post.brief || "Check out this blog post",
        date: new Date(post.publishedAt).toISOString().split("T")[0],
        slug: post.slug,
      };
    });

    return blogs;
  } catch (error) {
    console.error("Error fetching Hasnode blogs:", error);
    throw error;
  }
}

/**
 * Fetch a single blog post by slug
 * @param {string} slug - Blog post slug
 * @returns {Promise<Object>} - Blog post details
 */
export async function fetchHashnodeBlogBySlug(slug) {
  const query = `
    query {
      publication(host: "${BLOG_HOSTNAME}") {
        post(slug: "${slug}") {
          id
          title
          brief
          coverImage {
            url
          }
          author {
            name
            profilePicture
          }
          publishedAt
          readTimeInMinutes
          url
          tags {
            name
          }
        }
      }
    }
  `;

  try {
    const headers = {
      "Content-Type": "application/json",
    };
    if (process.env.HASHNODE_TOKEN) {
      headers["Authorization"] = process.env.HASHNODE_TOKEN.startsWith("Bearer ")
        ? process.env.HASHNODE_TOKEN
        : `Bearer ${process.env.HASHNODE_TOKEN}`;
    }

    const response = await fetch(HASNODE_GRAPHQL_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({ query }),
      next: { revalidate: 3600 },
    });

    const data = await response.json();

    if (!response.ok || data.errors) {
      console.error("Hasnode API Response:", {
        status: response.status,
        errors: data.errors,
      });
      throw new Error(data.errors?.[0]?.message || "Failed to fetch blog from Hasnode");
    }

    const post = data.data.publication.post;
    return {
      id: post.id,
      title: post.title,
      author: post.author.name,
      authorImage: post.author.profilePicture,
      authorUrl: `https://hashnode.com/@${post.author.name.toLowerCase().replace(/\s+/g, "")}`,
      url: post.url,
      category: post.tags?.[0]?.name || "General",
      readTime: `${post.readTimeInMinutes} min read`,
      image: post.coverImage?.url,
      description: post.brief,
      date: new Date(post.publishedAt).toISOString().split("T")[0],
      tags: post.tags.map((tag) => tag.name),
    };
  } catch (error) {
    console.error("Error fetching Hasnode blog:", error);
    throw error;
  }
}
