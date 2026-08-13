"use client";

import { Penguin3DCanvas } from "./Penguin3DCanvas";

export function GlobalBackgroundPenguins() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none opacity-40 dark:opacity-30">
      {/* Top Left Floating Small Crystal Penguin */}
      <div className="absolute top-20 left-4 sm:left-10 transform -translate-x-1/4 scale-75 hidden md:block">
        <Penguin3DCanvas size={160} side="left" interactive={false} />
      </div>

      {/* Middle Right Floating Small Crystal Penguin */}
      <div className="absolute top-1/2 right-4 sm:right-10 transform translate-x-1/4 -translate-y-1/2 scale-75 hidden lg:block">
        <Penguin3DCanvas size={180} side="right" interactive={false} />
      </div>

      {/* Bottom Left Floating Small Crystal Penguin */}
      <div className="absolute bottom-20 left-6 sm:left-16 transform scale-70 hidden md:block">
        <Penguin3DCanvas size={150} side="left" interactive={false} />
      </div>
    </div>
  );
}
