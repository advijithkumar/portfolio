"use client";

import {
  SiC,
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiGit,
  SiJavascript,
  SiLinux,
  SiNodedotjs,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "@icons-pack/react-simple-icons";

import { Code2, Server, Wrench, Monitor, Coffee, Sparkles, Smartphone, Terminal } from "lucide-react";
import { motion } from "motion/react";

import { skillGroups } from "@/data/skills";
import { GSAPSectionWrapper } from "@/components/sections/GSAPSectionWrapper";
import { SvgDrawLine } from "@/components/common/SvgDrawLine";

const iconMap = {
  c: SiC,
  cplusplus: SiCplusplus,
  java: Coffee,
  python: SiPython,
  typescript: SiTypescript,
  javascript: SiJavascript,
  dart: Terminal,

  nodedotjs: SiNodedotjs,
  express: SiExpress,
  springboot: SiSpringboot,
  postgresql: SiPostgresql,

  react: SiReact,
  nextdotjs: SiNextdotjs,
  tailwindcss: SiTailwindcss,
  flutter: Smartphone,
  htmlcss: Monitor,

  linux: SiLinux,
  git: SiGit,
  docker: SiDocker,
  firebase: SiFirebase,
  antigravity: Sparkles,
} as const;

const groupIcons = {
  Languages: Code2,
  Backend: Server,
  Frontend: Monitor,
  "Tools & Systems": Wrench,
} as const;

export function Skills() {
  return (
    <GSAPSectionWrapper id="skills" className="border-t-2 border-border bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl gsap-reveal">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FE7F2D]">
            skills
          </p>

          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black lowercase tracking-tight text-black dark:text-[#DEDFE0]">
            technologies i work with
          </h2>

          <SvgDrawLine className="my-2 max-w-sm opacity-60" strokeColor="#FE7F2D" />

          <p className="mt-3 sm:mt-4 text-base sm:text-lg font-medium text-muted-foreground">
            a selection of languages, frameworks, databases, and tools i use while building projects.
          </p>
        </div>

        <div className="mt-8 sm:mt-12 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => {
            const GroupIcon = groupIcons[group.title];

            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -4, x: -2 }}
                className="interactive border-2 border-black dark:border-[#DEDFE0] bg-card text-card-foreground p-4 sm:p-6 shadow-flat hover:shadow-flat-hover transition-all duration-200"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="border-2 border-black dark:border-[#DEDFE0] bg-[#233D4D] p-2 sm:p-2.5 text-white shadow-[2px_2px_0px_0px_#000000]">
                    <GroupIcon className="size-5 sm:size-6" />
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-black lowercase text-black dark:text-[#DEDFE0]">
                      {group.title.toLowerCase()}
                    </h3>

                    <p className="text-xs sm:text-sm font-semibold text-muted-foreground">
                      {group.description.toLowerCase()}
                    </p>
                  </div>
                </div>

                <div className="mt-5 sm:mt-6 flex flex-wrap gap-2 sm:gap-2.5">
                  {group.skills.map((skill) => {
                    const Icon = iconMap[skill.icon];

                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={{ scale: 1.06, y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        className="interactive inline-flex items-center gap-1.5 sm:gap-2 border-2 border-black dark:border-[#DEDFE0] bg-[#EAECF0] dark:bg-[#233D4D] px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[10px] sm:text-xs font-bold lowercase tracking-wider text-black dark:text-[#DEDFE0] transition-colors hover:bg-[#FE7F2D] hover:text-black dark:hover:bg-[#FE7F2D] dark:hover:text-black"
                      >
                        <Icon size={14} className="sm:w-[16px] sm:h-[16px]" />
                        <span>{skill.name.toLowerCase()}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </GSAPSectionWrapper>
  );
}