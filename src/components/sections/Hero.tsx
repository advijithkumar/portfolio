"use client";

import Link from "next/link";
import { ArrowDown, Download, Mail } from "lucide-react";
import { motion } from "motion/react";

import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-transparent py-20 border-b-2 border-border"
    >
      {/* Neo-brutalist decorative background elements */}
      <div className="absolute top-1/4 right-10 -z-10 hidden size-72 border-4 border-black bg-[#FE7F2D] shadow-[8px_8px_0px_0px_#000000] lg:block" />
      <div className="absolute bottom-10 right-1/4 -z-10 hidden size-48 border-4 border-black bg-[#233D4D] shadow-[6px_6px_0px_0px_#000000] lg:block" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Badge className="mb-6 border-2 border-black bg-[#FE7F2D] text-black font-bold lowercase rounded-none px-3 py-1 text-xs">
              {profile.availability.toLowerCase()}
            </Badge>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-base sm:text-lg font-black lowercase tracking-wider text-[#233D4D]"
          >
            hi, i&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight lowercase text-black leading-none"
          >
            {profile.name.toLowerCase()}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="mt-4 text-lg sm:text-2xl lg:text-3xl font-extrabold text-[#233D4D] lowercase"
          >
            {profile.role.toLowerCase()}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.45 }}
            className="mt-6 max-w-2xl text-sm sm:text-base md:text-lg font-medium leading-relaxed text-muted-foreground"
          >
            {profile.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.55 }}
            className="mt-8 flex flex-wrap gap-3 sm:gap-4"
          >
            <Button className="h-9 px-4 text-xs sm:h-12 sm:px-6 sm:text-sm" asChild>
              <Link href="#projects">
                view projects
                <ArrowDown className="size-4 ml-1" />
              </Link>
            </Button>

            <Button variant="outline" className="h-9 px-4 text-xs sm:h-12 sm:px-6 sm:text-sm" asChild>
              <a href={profile.resume} target="_blank" rel="noreferrer">
                resume
                <Download className="size-4 ml-1" />
              </a>
            </Button>

            <Button variant="secondary" className="h-9 px-4 text-xs sm:h-12 sm:px-6 sm:text-sm" asChild>
              <a href="#contact">
                contact me
                <Mail className="size-4 ml-1" />
              </a>
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.65 }}
            className="mt-8 text-xs sm:text-sm font-bold lowercase tracking-wider text-[#233D4D]"
          >
            based in {profile.location.toLowerCase()}
          </motion.p>
        </div>
      </div>
    </section>
  );
}