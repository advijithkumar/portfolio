import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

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

  // Detailed reading text based on the blog post topic
  const getMockArticleBody = () => {
    switch (post.slug) {
      case "under-the-hood-of-redis-caching":
        return (
          <>
            <p>
              Caching is one of the most effective strategies to scale web applications. By storing computed or retrieved data in a fast, in-memory store like <strong className="font-extrabold text-[#233D4D] dark:text-[#FE7F2D]">Redis</strong>, you can bypass heavy database queries and serve API responses in sub-millisecond speeds.
            </p>
            <h3>Why Choose Redis?</h3>
            <p>
              Unlike standard relational databases that write data to disk, <strong className="font-extrabold text-[#233D4D] dark:text-[#FE7F2D]">Redis</strong> holds key-value dataset structures in RAM. It supports advanced data structures like hashes, lists, sets, and sorted sets, making it versatile for session management, job queues, and database caching layers.
            </p>
            <h3>Eviction Policies</h3>
            <p>
              Since server RAM is finite, configuring how Redis behaves when it runs out of allocated memory space is crucial. Common eviction strategies include:
            </p>
            <ul>
              <li><strong className="font-bold text-black dark:text-white">LRU (Least Recently Used):</strong> Evicts keys that haven&apos;t been accessed for the longest period of time.</li>
              <li><strong className="font-bold text-black dark:text-white">LFU (Least Frequently Used):</strong> Tracks access frequency counters and removes keys with the lowest hit count.</li>
              <li><strong className="font-bold text-black dark:text-white">NoEviction:</strong> Returns out-of-memory errors when attempting to insert new data.</li>
            </ul>
          </>
        );
      case "neo-brutalist-web-design-guide":
        return (
          <>
            <p>
              Web design trends move in cycles. After years of minimalist, soft-shadowed corporate interfaces, engineers and designers are embracing a bold, high-contrast aesthetic: <strong className="font-extrabold text-[#233D4D] dark:text-[#FE7F2D]">Neo-Brutalism</strong>.
            </p>
            <h3>What Defines Neo-Brutalism?</h3>
            <p>
              Neo-Brutalism values architectural layout clarity, combining high-contrast colors with flat shadow offsets. Key design principles include:
            </p>
            <ul>
              <li><strong className="font-bold text-black dark:text-white">Thick Dark Borders:</strong> Defining components clearly using robust 2px-4px black borders.</li>
              <li><strong className="font-bold text-black dark:text-white">Flat Offset Shadows:</strong> Avoiding blurry drop shadows and instead using solid colored offset blocks.</li>
              <li><strong className="font-bold text-black dark:text-white">Expressive Typography:</strong> Utilizing bold geometric typography like Space Grotesk and Outfit.</li>
              <li><strong className="font-bold text-black dark:text-white">Vibrant Accent Colors:</strong> Using curated primary accent blocks like Orange (#FE7F2D) and Deep Navy (#233D4D).</li>
            </ul>
          </>
        );
      case "mesh-algorithms-python":
        return (
          <>
            <p>
              Manipulating 3D geometries is a fundamental challenge in computer graphics, 3D mesh modeling, and additive manufacturing. Validating STL files for 3D printing requires analyzing mesh topologies to detect errors like non-manifold edges, holes, and inverted normals.
            </p>
            <h3>Understanding Triangle Adjacency</h3>
            <p>
              In a shared-edge triangle mesh, each face shares boundaries with neighboring triangles. Tracking these adjacency mappings allows us to traverse the mesh surface recursively using algorithms like <strong className="font-extrabold text-[#233D4D] dark:text-[#FE7F2D]">Triangle Propagation</strong>:
            </p>
            <ul>
              <li><strong className="font-bold text-black dark:text-white">Edge Identification:</strong> Creating hash keys from pairs of sorted vertex coordinates to map edges to adjacent faces.</li>
              <li><strong className="font-bold text-black dark:text-white">Neighbor Propagation:</strong> Recursively traversing from a seed triangle to all shared neighbors to discover closed shells or disconnected components.</li>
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
        <Button variant="ghost" asChild className="-ml-3 mb-8 text-black dark:text-[#DEDFE0] capitalize">
          <Link href="/blog" className="inline-flex items-center gap-2">
            <ArrowLeft className="size-4" />
            Back to Blog
          </Link>
        </Button>

        <article className="border-2 border-black dark:border-[#DEDFE0] bg-card text-card-foreground p-6 sm:p-10 shadow-flat">
          <header className="border-b-2 border-border pb-6 mb-8">
            <div className="flex flex-wrap items-center gap-3">
              <Badge className="border border-black dark:border-[#DEDFE0] bg-[#233D4D] dark:bg-[#FE7F2D] text-white dark:text-black font-bold rounded-none capitalize">
                {post.category}
              </Badge>

              <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground ml-auto">
                <span className="flex items-center gap-1">
                  <Calendar className="size-3.5 text-[#FE7F2D]" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="size-3.5 text-[#FE7F2D]" />
                  {post.readingTime}
                </span>
              </div>
            </div>

            <h1 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-black capitalize tracking-tight leading-tight text-black dark:text-white">
              {post.title}
            </h1>
          </header>

          {/* Article Content */}
          <div className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-black prose-headings:capitalize prose-h3:text-lg sm:prose-h3:text-xl prose-p:leading-relaxed prose-li:my-1 text-black dark:text-[#DEDFE0]">
            {getMockArticleBody()}
          </div>

          <footer className="mt-10 pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-[#EAECF0] dark:bg-[#233D4D] text-black dark:text-[#DEDFE0] font-semibold text-[10px] tracking-wider px-2 py-0.5 border border-black/20 dark:border-white/20"
              >
                #{tag}
              </span>
            ))}
          </footer>
        </article>
      </div>
    </main>
  );
}
