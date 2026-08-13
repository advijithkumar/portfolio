import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

import { projects } from "@/data/projects";
import { getProjectContent } from "@/lib/mdx";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const projectIndex = projects.findIndex(
    (item) => item.slug === slug,
  );

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const content = await getProjectContent(project.slug);

  const previousProject =
    projectIndex > 0
      ? projects[projectIndex - 1]
      : null;

  const nextProject =
    projectIndex < projects.length - 1
      ? projects[projectIndex + 1]
      : null;

  return (
    <main>
      {/* Project Hero */}
      <section className="border-b-2 border-border py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Button
            variant="ghost"
            asChild
            className="-ml-3 mb-8 text-black dark:text-[#DEDFE0] capitalize"
          >
            <Link href="/projects">
              <ArrowLeft className="size-4" />
              Back to Projects
            </Link>
          </Button>

          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border border-black dark:border-[#DEDFE0] bg-[#233D4D] text-white font-bold rounded-none capitalize">
                  {project.category}
                </Badge>

                <Badge variant="outline" className="border border-black dark:border-[#DEDFE0] font-bold rounded-none capitalize">
                  {project.status}
                </Badge>

                <span className="text-sm font-bold text-muted-foreground ml-2">
                  {project.year}
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-black capitalize tracking-tight sm:text-5xl lg:text-6xl text-black dark:text-white">
                {project.title}
              </h1>

              <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <Badge
                    key={technology}
                    variant="outline"
                    className="border border-black dark:border-[#DEDFE0] font-bold rounded-none px-2.5 py-1 text-xs"
                  >
                    {technology}
                  </Badge>
                ))}
              </div>

              {(project.github || project.liveUrl) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.github && (
                    <Button asChild className="font-bold shadow-flat hover:shadow-flat-hover transition-all">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub Repository
                        <ExternalLink className="size-4 ml-1" />
                      </a>
                    </Button>
                  )}

                  {project.liveUrl && (
                    <Button
                      variant="outline"
                      asChild
                      className="font-bold shadow-flat hover:shadow-flat-hover transition-all"
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                        <ExternalLink className="size-4 ml-1" />
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </div>

            {project.image && (
              <div className="relative aspect-video overflow-hidden border-2 border-black dark:border-[#DEDFE0] bg-muted shadow-flat">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <article className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-black prose-headings:capitalize text-black dark:text-[#DEDFE0]">
            {content}
          </article>
        </div>
      </section>

      {/* Project Navigation */}
      <section className="border-t-2 border-border py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {previousProject ? (
              <Button
                variant="outline"
                asChild
                className="h-auto justify-start p-5 border-2 border-black dark:border-[#DEDFE0] shadow-flat hover:shadow-flat-hover transition-all"
              >
                <Link
                  href={`/projects/${previousProject.slug}`}
                >
                  <ArrowLeft className="size-4" />

                  <span className="flex flex-col items-start ml-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#FE7F2D]">
                      Previous Project
                    </span>

                    <span className="mt-1 font-black text-sm capitalize">
                      {previousProject.title}
                    </span>
                  </span>
                </Link>
              </Button>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Button
                variant="outline"
                asChild
                className="h-auto justify-end p-5 border-2 border-black dark:border-[#DEDFE0] shadow-flat hover:shadow-flat-hover transition-all"
              >
                <Link
                  href={`/projects/${nextProject.slug}`}
                >
                  <span className="flex flex-col items-end mr-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#FE7F2D]">
                      Next Project
                    </span>

                    <span className="mt-1 font-black text-sm capitalize">
                      {nextProject.title}
                    </span>
                  </span>

                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}