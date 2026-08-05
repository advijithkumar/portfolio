"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/button";

export function Projects() {
  const featuredProjects = projects.filter(
    (project) => project.featured,
  );

  return (
    <section id="projects" className="border-t-2 border-border bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b-2 border-border pb-6 sm:pb-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FE7F2D]">
              projects
            </p>

            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black lowercase tracking-tight text-black">
              things i&apos;ve built
            </h2>

            <p className="mt-3 sm:mt-4 text-base sm:text-lg font-medium text-muted-foreground">
              a selection of projects where i explore software, systems, and practical technology.
            </p>
          </div>

          <Button variant="outline" className="h-9 px-4 text-xs" asChild>
            <Link href="/projects">
              view all projects
              <ArrowRight className="size-4 ml-1" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 sm:mt-12 grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}