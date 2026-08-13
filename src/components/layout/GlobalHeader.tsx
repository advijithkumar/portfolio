import Link from "next/link";
import { profile } from "@/data/profile";
import { HeaderActions } from "@/components/navigation/HeaderActions";
import { Magnetic } from "@/components/common/Magnetic";

export function GlobalHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-border bg-card/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Magnetic>
          <Link
            href="/"
            className="interactive text-xl font-black lowercase tracking-wider text-foreground hover:text-[#FE7F2D] transition-colors"
            aria-label="Go to homepage"
          >
            {profile.name.toLowerCase()}
          </Link>
        </Magnetic>

        <HeaderActions />
      </div>
    </header>
  );
}