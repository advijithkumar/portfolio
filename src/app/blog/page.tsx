"use client";

import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { blogPosts } from "@/data/blog";
import { Badge } from "@/components/ui/badge";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-transparent py-16">
      <section className="border-b-2 border-black dark:border-[#EAECF0] pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FE7F2D]">
            writing
          </p>
          <h1 className="mt-2 text-4xl font-black lowercase tracking-tight sm:text-5xl lg:text-6xl text-black dark:text-white">
            my blog
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg font-medium text-muted-foreground">
            thoughts, technical tutorials, and articles about backend systems, software engineering, and ui design.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="group flex flex-col justify-between border-2 border-black dark:border-[#EAECF0] bg-card text-card-foreground p-6 shadow-flat hover:shadow-flat-hover hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <Badge className="border border-black dark:border-[#EAECF0] bg-[#233D4D] dark:bg-[#FE7F2D] text-white dark:text-black font-bold rounded-none lowercase">
                      {post.category.toLowerCase()}
                    </Badge>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {post.date}
                    </span>
                  </div>

                  <h2 className="mt-4 text-xl font-bold leading-tight group-hover:text-[#FE7F2D] transition-colors lowercase text-black dark:text-white">
                    {post.title.toLowerCase()}
                  </h2>

                  <p className="mt-3 text-sm font-medium text-muted-foreground leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground border-b border-black/10 dark:border-white/10 pb-4 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="size-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {post.readingTime}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#EAECF0] dark:bg-[#233D4D] text-black dark:text-[#EAECF0] font-semibold text-[10px] lowercase tracking-wider px-2 py-0.5 border border-black/20 dark:border-white/20"
                      >
                        #{tag.toLowerCase()}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#233D4D] dark:text-[#FE7F2D] group-hover:text-[#FE7F2D] transition-colors lowercase"
                  >
                    read article
                    <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}