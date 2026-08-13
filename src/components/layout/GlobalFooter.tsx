"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import { Magnetic } from "@/components/common/Magnetic";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
];

export function GlobalFooter() {
  const pathname = usePathname();

  const checkIsActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <footer className="border-t-2 border-border bg-card relative z-10">
      <div className="mx-auto flex min-h-20 max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm font-bold text-foreground capitalize tracking-wider">
          © {new Date().getFullYear()} {profile.name} — All Rights Reserved.
        </p>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-6"
        >
          {footerLinks.map((link) => {
            const isActive = checkIsActive(link.href);

            return (
              <Magnetic key={link.href}>
                <Link
                  href={link.href}
                  className={`interactive text-sm font-bold tracking-wider transition-colors ${
                    isActive
                      ? "text-[#FE7F2D] underline underline-offset-4 decoration-2"
                      : "text-foreground/80 hover:text-[#FE7F2D]"
                  }`}
                >
                  {link.label}
                </Link>
              </Magnetic>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}