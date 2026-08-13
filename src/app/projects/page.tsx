import type { Metadata } from "next";

import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { GSAPSectionWrapper } from "@/components/sections/GSAPSectionWrapper";
import { SvgDrawLine } from "@/components/common/SvgDrawLine";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects, experiments, and software I've built.",
};

export default function ProjectsPage() {
  return (
    <main>
      <GSAPSectionWrapper className="border-b-2 border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20 sm:px-6 lg:px-8 gsap-reveal">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FE7F2D]">
            PORTFOLIO
          </p>

          <h1 className="mt-2 text-4xl sm:text-5xl lg:text-6xl font-black capitalize tracking-tight text-black dark:text-white">
            Projects
          </h1>

          <SvgDrawLine className="my-2 max-w-sm opacity-60" strokeColor="#FE7F2D" />

          <p className="mt-4 max-w-2xl text-base sm:text-lg font-medium leading-relaxed text-muted-foreground">
            A collection of software projects, systems architectures, and
            technical work I&apos;ve engineered while building and exploring
            different areas of computer science.
          </p>
        </div>
      </GSAPSectionWrapper>

      <GSAPSectionWrapper>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
              />
            ))}
          </div>
        </div>
      </GSAPSectionWrapper>
    </main>
  );
}