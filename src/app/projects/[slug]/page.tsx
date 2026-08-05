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
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Button
            variant="ghost"
            asChild
            className="-ml-3 mb-8"
          >
            <Link href="/projects">
              <ArrowLeft className="size-4" />
              Back to projects
            </Link>
          </Button>

          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">
                  {project.category}
                </Badge>

                <Badge variant="outline">
                  {project.status}
                </Badge>

                <span className="text-sm text-muted-foreground">
                  {project.year}
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <Badge
                    key={technology}
                    variant="outline"
                  >
                    {technology}
                  </Badge>
                ))}
              </div>

              {(project.github || project.liveUrl) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.github && (
                    <Button asChild>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub
                        <ExternalLink className="size-4" />
                      </a>
                    </Button>
                  )}

                  {project.liveUrl && (
                    <Button
                      variant="outline"
                      asChild
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                        <ExternalLink className="size-4" />
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </div>

            {project.image && (
              <div className="relative aspect-video overflow-hidden rounded-2xl border bg-muted">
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
      <section>
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <article className="prose prose-neutral dark:prose-invert max-w-none">
            {content}
          </article>
        </div>
      </section>

      {/* Project Navigation */}
      <section className="border-t">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {previousProject ? (
              <Button
                variant="outline"
                asChild
                className="h-auto justify-start p-5"
              >
                <Link
                  href={`/projects/${previousProject.slug}`}
                >
                  <ArrowLeft className="size-4" />

                  <span className="flex flex-col items-start">
                    <span className="text-xs text-muted-foreground">
                      Previous project
                    </span>

                    <span className="mt-1 font-medium">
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
                className="h-auto justify-end p-5"
              >
                <Link
                  href={`/projects/${nextProject.slug}`}
                >
                  <span className="flex flex-col items-end">
                    <span className="text-xs text-muted-foreground">
                      Next project
                    </span>

                    <span className="mt-1 font-medium">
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