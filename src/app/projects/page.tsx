import type { Metadata } from "next";

import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects, experiments, and software I've built.",
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-muted-foreground">
            Portfolio
          </p>

          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
            Projects
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            A collection of software projects, experiments, and
            technical work I&apos;ve built while learning and exploring
            different areas of computer science.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}