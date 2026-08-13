"use client";

import Link from "next/link";
import { ArrowDown, Download, Mail } from "lucide-react";
import { motion } from "motion/react";

import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Magnetic } from "@/components/common/Magnetic";
import { SvgDrawLine } from "@/components/common/SvgDrawLine";
import { GSAPSectionWrapper } from "@/components/sections/GSAPSectionWrapper";

export function Hero() {
  return (
    <GSAPSectionWrapper
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-transparent py-20 border-b-2 border-border"
    >
      {/* Neo-brutalist decorative background elements with motion hover */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-10 -z-10 hidden size-72 border-4 border-black bg-[#FE7F2D] shadow-[8px_8px_0px_0px_#000000] lg:block"
      />
      <motion.div
        animate={{ y: [0, 12, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-1/4 -z-10 hidden size-48 border-4 border-black bg-[#233D4D] shadow-[6px_6px_0px_0px_#000000] lg:block"
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="gsap-reveal">
            <Badge className="mb-6 border-2 border-black bg-[#FE7F2D] text-black font-bold lowercase rounded-none px-3 py-1 text-xs shadow-[2px_2px_0px_0px_#000000]">
              {profile.availability.toLowerCase()}
            </Badge>
          </div>

          <p className="gsap-reveal text-base sm:text-lg font-black lowercase tracking-wider text-[#233D4D] dark:text-[#FE7F2D]">
            hi, i&apos;m
          </p>

          <h1 className="gsap-reveal mt-3 text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight lowercase text-black dark:text-white leading-none">
            {profile.name.toLowerCase()}
          </h1>

          <p className="gsap-reveal mt-4 text-lg sm:text-2xl lg:text-3xl font-extrabold text-[#233D4D] dark:text-[#DEDFE0] lowercase">
            {profile.role.toLowerCase()}
          </p>

          {/* Anime.js SVG Accent line */}
          <SvgDrawLine className="my-2 max-w-md opacity-80" strokeColor="#FE7F2D" />

          <p className="gsap-reveal mt-4 max-w-2xl text-sm sm:text-base md:text-lg font-medium leading-relaxed text-muted-foreground">
            {profile.description}
          </p>

          <div className="gsap-reveal mt-8 flex flex-wrap gap-3 sm:gap-4">
            <Magnetic>
              <Button className="h-9 px-4 text-xs sm:h-12 sm:px-6 sm:text-sm font-bold shadow-flat hover:shadow-flat-hover transition-all" asChild>
                <Link href="#projects">
                  view projects
                  <ArrowDown className="size-4 ml-1" />
                </Link>
              </Button>
            </Magnetic>

            <Magnetic>
              <Button variant="outline" className="h-9 px-4 text-xs sm:h-12 sm:px-6 sm:text-sm font-bold shadow-flat hover:shadow-flat-hover transition-all" asChild>
                <a href={profile.resume} target="_blank" rel="noreferrer">
                  resume
                  <Download className="size-4 ml-1" />
                </a>
              </Button>
            </Magnetic>

            <Magnetic>
              <Button variant="secondary" className="h-9 px-4 text-xs sm:h-12 sm:px-6 sm:text-sm font-bold shadow-flat hover:shadow-flat-hover transition-all" asChild>
                <a href="#contact">
                  contact me
                  <Mail className="size-4 ml-1" />
                </a>
              </Button>
            </Magnetic>
          </div>

          <p className="gsap-reveal mt-8 text-xs sm:text-sm font-bold lowercase tracking-wider text-[#233D4D] dark:text-[#FE7F2D]">
            based in {profile.location.toLowerCase()}
          </p>
        </div>
      </div>
    </GSAPSectionWrapper>
  );
}