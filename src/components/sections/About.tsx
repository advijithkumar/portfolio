"use client";

import { GraduationCap, MapPin } from "lucide-react";
import { motion } from "motion/react";

import { education } from "@/data/education";
import { GSAPSectionWrapper } from "@/components/sections/GSAPSectionWrapper";
import { SvgDrawLine } from "@/components/common/SvgDrawLine";

export function About() {
  return (
    <GSAPSectionWrapper
      id="about"
      className="relative border-t-2 border-border bg-transparent py-16 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          {/* Introduction */}
          <div className="gsap-reveal">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FE7F2D]">
              ABOUT
            </p>

            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black capitalize tracking-tight text-black dark:text-[#DEDFE0]">
              A Little About Me
            </h2>

            <SvgDrawLine className="my-3 max-w-xs opacity-70" strokeColor="#233D4D" />

            <div className="mt-4 sm:mt-6 max-w-2xl space-y-4 text-base sm:text-lg font-medium text-muted-foreground leading-relaxed">
              <p>
                I am a final-year Computer Science student at{" "}
                <strong className="font-extrabold text-black dark:text-white">Meenakshi College of Engineering</strong> interested in building scalable{" "}
                <strong className="font-extrabold text-[#233D4D] dark:text-[#FE7F2D]">backend architectures</strong> and mobile applications.
              </p>
              <p>
                My current focus includes{" "}
                <strong className="font-extrabold text-black dark:text-white">backend engineering</strong>,{" "}
                <strong className="font-extrabold text-black dark:text-white">PostgreSQL database design</strong>,{" "}
                <strong className="font-extrabold text-black dark:text-white">Linux systems</strong>,{" "}
                <strong className="font-extrabold text-black dark:text-white">distributed systems</strong>, and{" "}
                <strong className="font-extrabold text-[#233D4D] dark:text-[#FE7F2D]">AI-assisted software development</strong>.
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="gsap-reveal">
            <div className="flex items-center gap-2 border-b-2 border-border pb-2 sm:pb-3">
              <div className="border-2 border-border bg-[#233D4D] p-1.5 sm:p-2 text-white shadow-[2px_2px_0px_0px_#000000]">
                <GraduationCap className="size-4 sm:size-5" />
              </div>

              <h3 className="text-xl sm:text-2xl font-black capitalize text-black dark:text-[#DEDFE0]">
                Education
              </h3>
            </div>

            <div className="mt-5 sm:mt-6 space-y-4 sm:space-y-6">
              {education.map((item, idx) => (
                <motion.article
                  key={`${item.institution}-${item.degree}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.1 }}
                  whileHover={{ y: -4, x: -2 }}
                  className="interactive border-2 border-black dark:border-[#DEDFE0] bg-card text-card-foreground p-4 sm:p-6 shadow-flat hover:shadow-flat-hover transition-all duration-200"
                >
                  <h4 className="text-base sm:text-lg font-black capitalize text-black dark:text-[#DEDFE0]">
                    {item.degree}
                  </h4>

                  <p className="mt-1 text-sm sm:text-base font-bold text-[#233D4D] dark:text-[#FE7F2D]">
                    {item.institution}
                  </p>

                  <div className="mt-2 sm:mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[10px] sm:text-xs font-semibold text-muted-foreground">
                    <span>{item.period}</span>

                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3 sm:size-3.5 text-[#FE7F2D]" />
                      {item.location}
                    </span>
                  </div>

                  <p className="mt-3 sm:mt-4 text-xs sm:text-sm font-medium leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </GSAPSectionWrapper>
  );
}