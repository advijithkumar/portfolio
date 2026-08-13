"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/button";
import { GSAPSectionWrapper } from "@/components/sections/GSAPSectionWrapper";
import { Magnetic } from "@/components/common/Magnetic";
import { SvgDrawLine } from "@/components/common/SvgDrawLine";

export function Projects() {
  const featuredProjects = projects.filter(
    (project) => project.featured,
  );

  return (
    <GSAPSectionWrapper id="projects" className="border-t-2 border-border bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b-2 border-border pb-6 sm:pb-8 gsap-reveal">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FE7F2D]">
              PROJECTS
            </p>

            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black capitalize tracking-tight text-black dark:text-[#DEDFE0]">
              Things I&apos;ve Built
            </h2>

            <SvgDrawLine className="my-2 max-w-sm opacity-60" strokeColor="#FE7F2D" />

            <p className="mt-3 sm:mt-4 text-base sm:text-lg font-medium text-muted-foreground">
              A selection of software projects and systems engineered with practical technologies.
            </p>
          </div>

          <Magnetic>
            <Button variant="outline" className="h-9 px-4 text-xs font-bold shadow-flat hover:shadow-flat-hover transition-all capitalize" asChild>
              <Link href="/projects">
                View All Projects
                <ArrowRight className="size-4 ml-1" />
              </Link>
            </Button>
          </Magnetic>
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
    </GSAPSectionWrapper>
  );
}