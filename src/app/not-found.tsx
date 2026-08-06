"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Home, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center p-4 bg-transparent text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="max-w-md w-full border-4 border-black dark:border-[#DEDFE0] bg-card text-card-foreground p-8 shadow-flat relative overflow-hidden"
      >
        {/* Animated eye/face icon */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, -5, 5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mx-auto w-16 h-16 sm:w-20 sm:h-20 border-4 border-black dark:border-[#DEDFE0] bg-[#FE7F2D] flex items-center justify-center text-black mb-6 shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#DEDFE0]"
        >
          <EyeOff className="size-8 sm:size-10 stroke-[2.5]" />
        </motion.div>

        <h1 className="text-6xl font-black lowercase tracking-tight text-black dark:text-white leading-none">
          404
        </h1>
        
        <h2 className="mt-4 text-lg sm:text-xl font-bold lowercase text-[#233D4D] dark:text-[#FE7F2D]">
          lost in the codebase?
        </h2>

        <p className="mt-4 text-xs sm:text-sm font-medium leading-relaxed text-muted-foreground">
          this route doesn&apos;t exist. maybe the server evicted it, or perhaps you just wanted to see what our 404 page looks like. (it looks like this).
        </p>

        {/* Back to Safety Button */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-8"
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