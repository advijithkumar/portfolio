/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center p-4 bg-transparent text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="max-w-md w-full border-4 border-black dark:border-[#DEDFE0] bg-card text-card-foreground p-6 sm:p-8 shadow-flat relative overflow-hidden"
      >
        {/* Confused Cat GIF */}
        <div className="relative mx-auto w-full aspect-video border-4 border-black dark:border-[#DEDFE0] mb-6 shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#DEDFE0] overflow-hidden bg-muted">
          <img
            src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExYTYyejN6NWFqeXJmbnoyeDZ6aGNnaGhmbWxzM21zdnRmbnl3cWtnZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/dnLm63dmD9lXW/giphy.gif"
            alt="Confused cat looking around"
            className="w-full h-full object-cover"
          />
        </div>

        <h1 className="text-4xl sm:text-5xl font-black lowercase tracking-tight text-black dark:text-white leading-none">
          oops!
        </h1>
        
        <h2 className="mt-3 text-lg sm:text-xl font-bold lowercase text-[#233D4D] dark:text-[#FE7F2D]">
          we can&apos;t find this page.
        </h2>

        <p className="mt-3 text-xs sm:text-sm font-medium leading-relaxed text-muted-foreground">
          it looks like you took a wrong turn. let&apos;s get you back home.
        </p>

        {/* Back to Safety Button */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-6 sm:mt-8"
        >
          <Button asChild className="w-full h-11 sm:h-12 text-xs sm:text-sm font-bold border-2 border-black dark:border-white">
            <Link href="/" className="lowercase inline-flex items-center justify-center gap-2">
              <Home className="size-4" />
              back to safety
            </Link>
          </Button>
        </motion.div>

        {/* Decorative absolute blocks floating */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute -top-6 -right-6 size-12 border-2 border-black dark:border-[#DEDFE0] bg-[#233D4D]/20 -z-10"
        />
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-6 -left-6 size-12 border-2 border-black dark:border-[#DEDFE0] bg-[#FE7F2D]/20 -z-10 rounded-full"
        />
      </motion.div>
    </main>
  );
}