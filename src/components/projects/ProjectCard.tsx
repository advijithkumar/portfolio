"use client";

import Image from "next/image";
import Link from "next/link";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

import type { Project } from "@/types/project";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/common/Magnetic";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  // 3D Tilt Physics
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="interactive group flex flex-col justify-between border-2 border-black dark:border-[#DEDFE0] bg-card text-card-foreground shadow-flat hover:shadow-flat-hover transition-all duration-200"
    >
      <div>
        {project.image && (
          <div className="relative aspect-video overflow-hidden border-b-2 border-black dark:border-[#DEDFE0] bg-muted">
            <Image
              src={project.image}
              alt={`${project.title} project preview`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        )}

        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <Badge className="border border-black dark:border-[#DEDFE0] bg-[#233D4D] dark:bg-[#FE7F2D] text-white dark:text-black font-bold rounded-none lowercase text-[9px] sm:text-[10px]">
              {project.category.toLowerCase()}
            </Badge>

            <span className="text-[10px] sm:text-xs font-bold text-[#233D4D] dark:text-[#DEDFE0]">
              {project.year}
            </span>
          </div>

          <h3 className="mt-3 sm:mt-4 text-lg sm:text-xl md:text-2xl font-black lowercase text-black dark:text-[#DEDFE0] leading-tight group-hover:text-[#FE7F2D] transition-colors">
            {project.title.toLowerCase()}
          </h3>

          <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm font-medium leading-relaxed text-muted-foreground">
            {project.shortDescription}
          </p>

          <div className="mt-4 sm:mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-black dark:border-[#DEDFE0] bg-[#EAECF0] dark:bg-[#233D4D] text-black dark:text-[#DEDFE0] font-bold text-[9px] sm:text-[10px] lowercase tracking-wider px-2 py-0.5"
              >
                {tech.toLowerCase()}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t-2 border-black dark:border-[#DEDFE0] p-4 sm:p-6 bg-[#EAECF0]/30 dark:bg-black/20">
        <Magnetic className="flex-1">
          <Button asChild className="w-full font-bold h-9 sm:h-10 text-xs sm:text-sm shadow-flat hover:shadow-flat-hover transition-all">
            <Link href={`/projects/${project.slug}`}>
              view case study
              <ArrowUpRight className="size-4 ml-1" />
            </Link>
          </Button>
        </Magnetic>

        {project.github && (
          <Magnetic>
            <Button variant="outline" size="icon" className="shadow-flat hover:shadow-flat-hover transition-all" asChild>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} on GitHub`}
              >
                <SiGithub size={16} />
              </a>
            </Button>
          </Magnetic>
        )}
      </div>
    </motion.article>
  );
}