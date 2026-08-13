"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, Download, Mail } from "lucide-react";
import { motion } from "motion/react";

import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Magnetic } from "@/components/common/Magnetic";
import { SvgDrawLine } from "@/components/common/SvgDrawLine";
import { GSAPSectionWrapper } from "@/components/sections/GSAPSectionWrapper";
import { Penguin3DCanvas } from "@/components/canvas/Penguin3DCanvas";

export function Hero() {
  const [isPenguinReady, setIsPenguinReady] = useState(false);

  return (
    <GSAPSectionWrapper
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-transparent py-16 sm:py-20 border-b-2 border-border"
    >
      {/* Background Decorative Blocks */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-10 -z-10 hidden size-72 border-4 border-black bg-[#FE7F2D] shadow-[8px_8px_0px_0px_#000000] lg:block opacity-20"
      />
      <motion.div
        animate={{ y: [0, 12, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 -z-10 hidden size-48 border-4 border-black bg-[#233D4D] shadow-[6px_6px_0px_0px_#000000] lg:block opacity-20"
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[auto_1fr] items-center gap-8 lg:gap-12">
          {/* Single Left Side 3D Crystal Penguin */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center lg:justify-start order-2 lg:order-1"
          >
            <Penguin3DCanvas
              side="left"
              size={360}
              onReady={() => setIsPenguinReady(true)}
            />
          </motion.div>

          {/* Main Hero Center Information - Enters when 3D Penguin is ready */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isPenguinReady ? 1 : 0.8, y: isPenguinReady ? 0 : 10 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-3xl order-1 lg:order-2"
          >
            <div className="gsap-reveal">
              <Badge className="mb-6 border-2 border-black bg-[#FE7F2D] text-black font-bold capitalize rounded-none px-3 py-1 text-xs shadow-[2px_2px_0px_0px_#000000]">
                {profile.availability}
              </Badge>
            </div>

            <p className="gsap-reveal text-base sm:text-lg font-bold tracking-wider text-[#233D4D] dark:text-[#FE7F2D]">
              Hi, I&apos;m
            </p>

            <h1 className="gsap-reveal mt-3 text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight uppercase text-black dark:text-white leading-none">
              {profile.name}
            </h1>

            <p className="gsap-reveal mt-4 text-lg sm:text-2xl lg:text-3xl font-extrabold text-[#233D4D] dark:text-[#DEDFE0] capitalize">
              {profile.role}
            </p>

            {/* Anime.js SVG Accent line */}
            <SvgDrawLine
              className="my-2 max-w-md opacity-80"
              strokeColor="#FE7F2D"
            />

            <p className="gsap-reveal mt-4 max-w-2xl text-sm sm:text-base md:text-lg font-medium leading-relaxed text-muted-foreground">
              Final-year Computer Science student with a strong passion for{" "}
              <strong className="font-extrabold text-black dark:text-white">Backend Development</strong>,{" "}
              <strong className="font-extrabold text-black dark:text-white">Linux systems</strong>, and{" "}
              <strong className="font-extrabold text-black dark:text-white">PostgreSQL</strong>. Experienced in building Web and Mobile applications using{" "}
              <strong className="font-extrabold text-[#233D4D] dark:text-[#FE7F2D]">Node.js</strong>,{" "}
              <strong className="font-extrabold text-[#233D4D] dark:text-[#FE7F2D]">Express</strong>,{" "}
              <strong className="font-extrabold text-[#233D4D] dark:text-[#FE7F2D]">React</strong>,{" "}
              <strong className="font-extrabold text-[#233D4D] dark:text-[#FE7F2D]">Spring Boot</strong>, and{" "}
              <strong className="font-extrabold text-[#233D4D] dark:text-[#FE7F2D]">Flutter</strong>.
            </p>

            <div className="gsap-reveal mt-8 flex flex-wrap gap-3 sm:gap-4">
              <Magnetic>
                <Button
                  className="h-9 px-4 text-xs sm:h-12 sm:px-6 sm:text-sm font-bold shadow-flat hover:shadow-flat-hover transition-all capitalize"
                  asChild
                >
                  <Link href="#projects">
                    View Projects
                    <ArrowDown className="size-4 ml-1" />
                  </Link>
                </Button>
              </Magnetic>

              <Magnetic>
                <Button
                  variant="outline"
                  className="h-9 px-4 text-xs sm:h-12 sm:px-6 sm:text-sm font-bold shadow-flat hover:shadow-flat-hover transition-all capitalize"
                  asChild
                >
                  <a href={profile.resume} target="_blank" rel="noreferrer">
                    Resume
                    <Download className="size-4 ml-1" />
                  </a>
                </Button>
              </Magnetic>

              <Magnetic>
                <Button
                  variant="secondary"
                  className="h-9 px-4 text-xs sm:h-12 sm:px-6 sm:text-sm font-bold shadow-flat hover:shadow-flat-hover transition-all capitalize"
                  asChild
                >
                  <a href="#contact">
                    Contact Me
                    <Mail className="size-4 ml-1" />
                  </a>
                </Button>
              </Magnetic>
            </div>

            <p className="gsap-reveal mt-8 text-xs sm:text-sm font-bold tracking-wider text-[#233D4D] dark:text-[#FE7F2D]">
              Based in {profile.location}
            </p>
          </motion.div>
        </div>
      </div>
    </GSAPSectionWrapper>
  );
}
