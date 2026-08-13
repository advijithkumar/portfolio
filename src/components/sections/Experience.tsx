"use client";

import { Briefcase, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { experiences } from "@/data/experience";
import { Badge } from "@/components/ui/badge";
import { GSAPSectionWrapper } from "@/components/sections/GSAPSectionWrapper";
import { SvgDrawLine } from "@/components/common/SvgDrawLine";

export function Experience() {
  return (
    <GSAPSectionWrapper id="experience" className="border-t-2 border-border bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl gsap-reveal">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FE7F2D]">
            experience
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight lowercase text-black dark:text-[#DEDFE0]">
            my journey
          </h2>
          <SvgDrawLine className="my-2 max-w-sm opacity-60" strokeColor="#233D4D" />
          <p className="mt-3 sm:mt-4 text-base sm:text-lg font-medium text-muted-foreground">
            a track record of building backend systems, software engineering projects, and working with open source.
          </p>
        </div>

        <div className="mt-8 sm:mt-12 grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -6, x: -3 }}
              className="interactive group relative border-2 border-black dark:border-[#DEDFE0] bg-card text-card-foreground p-4 sm:p-6 shadow-flat hover:shadow-flat-hover transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <div className="border-2 border-black dark:border-[#DEDFE0] bg-[#233D4D] p-1.5 sm:p-2 text-white shadow-[2px_2px_0px_0px_#000000]">
                  <Briefcase className="size-4 sm:size-5" />
                </div>
                <div>
                  <h3 className="font-black text-base sm:text-lg leading-tight group-hover:text-[#FE7F2D] transition-colors lowercase text-black dark:text-[#DEDFE0]">
                    {exp.role.toLowerCase()}
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-[#233D4D] dark:text-[#FE7F2D]">
                    {exp.company}
                  </p>
                </div>
              </div>

              <div className="mt-3 sm:mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[10px] sm:text-xs font-semibold text-muted-foreground border-b border-black/10 dark:border-white/10 pb-3">
                <span>{exp.period}</span>
                <span className="flex items-center gap-1">
                  <MapPin className="size-3 text-[#FE7F2D]" />
                  {exp.location}
                </span>
              </div>

              <p className="mt-3 sm:mt-4 text-xs sm:text-sm font-medium leading-relaxed text-muted-foreground">
                {exp.description}
              </p>

              <div className="mt-5 sm:mt-6 flex flex-wrap gap-1.5 sm:gap-2">
                {exp.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="border border-black dark:border-[#DEDFE0] bg-[#EAECF0] dark:bg-[#233D4D] text-black dark:text-[#DEDFE0] font-bold rounded-none hover:bg-black hover:text-white dark:hover:bg-[#FE7F2D] dark:hover:text-black transition-colors text-[10px] sm:text-xs px-2 py-0.5 lowercase"
                  >
                    {tag.toLowerCase()}
                  </Badge>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </GSAPSectionWrapper>
  );
}