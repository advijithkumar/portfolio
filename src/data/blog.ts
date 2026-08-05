import type { BlogPost } from "@/types/blog";

export const blogPosts: BlogPost[] = [
  {
    slug: "under-the-hood-of-redis-caching",
    title: "Under the Hood of Redis Caching: Speeding Up API Responses",
    excerpt: "Explore how Redis works in-memory, key eviction policies, and how to implement a production-ready cache layer in Node.js.",
    date: "August 3, 2026",
    readingTime: "5 min read",
    category: "Backend",
    tags: ["Redis", "Node.js", "Caching", "Performance"]
  },
  {
    slug: "neo-brutalist-web-design-guide",
    title: "The Neo-Brutalist & Flat Web Design Guide",
    excerpt: "Why the modern web is shifting away from boring gradients and soft shadows towards bold typography, solid layouts, and interactive motion.",
    date: "July 28, 2026",
    readingTime: "4 min read",
    category: "Design",
    tags: ["UI/UX", "TailwindCSS", "CSS", "Web Design"]
  },
  {
    slug: "mesh-algorithms-python",
    title: "Understanding 3D Mesh Topology and Triangle Neighbors",
    excerpt: "An in-depth look at implementing neighbor propagation algorithms for STL mesh validation in Python and C++.",
    date: "June 15, 2026",
    readingTime: "8 min read",
    category: "Systems",
    tags: ["Python", "Algorithms", "3D Geometry", "Open3D"]
  }
];
