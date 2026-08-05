import Link from "next/link";

import { profile } from "@/data/profile";
import { HeaderActions } from "@/components/navigation/HeaderActions";

export function GlobalHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-border bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-xl font-black lowercase tracking-wider text-foreground hover:text-[#FE7F2D] transition-colors"
          aria-label="Go to homepage"
        >
          {profile.name.toLowerCase()}
        </Link>

        <HeaderActions />
      </div>
    </header>
  );
}