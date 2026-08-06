import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";

import { blogPosts } from "@/data/blog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  // Generate detailed reading text based on the blog post topic
  const getMockArticleBody = () => {
    switch (post.slug) {
      case "under-the-hood-of-redis-caching":
        return (
          <>
            <p>
              caching is one of the most effective ways to scale a web application. by storing computed or retrieved data in a fast, in-memory store like redis, you can bypass heavy database queries and complete responses in sub-millisecond times.
            </p>
            <h3>why redis?</h3>
            <p>
              unlike standard relational databases that write data to disk, redis holds everything in memory. it supports advanced data structures like hashes, lists, sets, and sorted sets, making it highly versatile for session management, queue queues, and database cache caching layers.
            </p>
            <h3>eviction policies</h3>
            <p>
              since memory is finite, configuring how redis behaves when it runs out of space is crucial. common policies include:
            </p>
            <ul>
              <li><strong>lru (least recently used):</strong> evicts the keys that haven&apos;t been accessed for the longest time.</li>
              <li><strong>lfu (least frequently used):</strong> tracks access frequency and removes keys with the lowest count.</li>
              <li><strong>noeviction:</strong> returns out-of-memory errors when attempting to insert new data.</li>
            </ul>
          </>
        );
      case "neo-brutalist-web-design-guide":
        return (
          <>
            <p>
              web design trends are cyclical. after years of minimal, soft-shadowed, and clean corporate layouts, developers and designer are embracing a louder aesthetic: neo-brutalism.
            </p>
            <h3>what defines neo-brutalism?</h3>
            <p>
              neo-brutalism values raw layout principles, combining high-contrast colors with flat offsets. key design features include:
            </p>
            <ul>
              <li><strong>thick dark borders:</strong> defining components clearly using robust black outlines.</li>
              <li><strong>flat shadows:</strong> avoiding fuzzy blurs and instead using solid colored offset blocks.</li>
              <li><strong>unusual typography:</strong> utilizing bold, often lowercase, monospace or geometric fonts.</li>
              <li><strong>clashing colors:</strong> using vibrant primary color blocks that demand immediate attention.</li>
            </ul>
          </>
        );
      case "mesh-algorithms-python":
        return (
          <>
            <p>
              manipulating 3d geometries is a core challenge in computer graphics and additive manufacturing. validating stl files for 3d printing requires analyzing mesh topologies to detect errors like non-manifold edges, holes, and incorrect normals.
            </p>
            <h3>understanding triangle adjacency</h3>
            <p>
              in an shared-edge triangle mesh, each face shares boundaries with neighboring triangles. tracking these adjacency mappings allows us to traverse the mesh surface recursively:
            </p>
            <ul>
              <li><strong>edge identification:</strong> creating hash keys from pairs of sorted vertex coordinates to map edges to their adjacent faces.</li>
              <li><strong>neighbor propagation:</strong> recursively traversing from a seed triangle to all shared neighbors to discover closed shells or disconnected components.</li>
            </ul>
          </>
        );
      default:
        return <p>{post.excerpt}</p>;
    }
  };

  return (
    <main className="min-h-screen bg-transparent py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Button variant="ghost" asChild className="-ml-3 mb-8 text-black dark:text-[#DEDFE0]">
          <Link href="/blog" className="lowercase inline-flex items-center gap-2">
            <ArrowLeft className="size-4" />
            back to blog
          </Link>
        </Button>

        <article className="border-2 border-black dark:border-[#DEDFE0] bg-card text-card-foreground p-6 sm:p-10 shadow-flat">
          <header className="border-b-2 border-border pb-6 mb-8">
            <div className="flex flex-wrap items-center gap-3">
              <Badge className="border border-black dark:border-[#DEDFE0] bg-[#233D4D] dark:bg-[#FE7F2D] text-white dark:text-black font-bold rounded-none lowercase">
                {post.category.toLowerCase()}
              </Badge>

              <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground ml-auto">
                <span className="flex items-center gap-1">
                  <Calendar className="size-3.5" />
                  {post.date.toLowerCase()}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="size-3.5" />
                  {post.readingTime}
                </span>
              </div>
            </div>

            <h1 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-black lowercase tracking-tight leading-tight text-black dark:text-white">
              {post.title.toLowerCase()}
            </h1>
          </header>

          {/* Article Content */}
          <div className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-black prose-headings:lowercase prose-h3:text-lg sm:prose-h3:text-xl prose-p:leading-relaxed prose-li:my-1 text-black dark:text-[#DEDFE0]">
            {getMockArticleBody()}
          </div>

          <footer className="mt-10 pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-[#EAECF0] dark:bg-[#233D4D] text-black dark:text-[#DEDFE0] font-semibold text-[10px] lowercase tracking-wider px-2 py-0.5 border border-black/20 dark:border-white/20"
              >
                #{tag.toLowerCase()}
              </span>
            ))}
          </footer>
        </article>
      </div>
    </main>
  );
}
