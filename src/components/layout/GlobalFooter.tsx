import Link from "next/link";
import { profile } from "@/data/profile";
import { Magnetic } from "@/components/common/Magnetic";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
];

export function GlobalFooter() {
  return (
    <footer className="border-t-2 border-border bg-card relative z-10">
      <div className="mx-auto flex min-h-20 max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm font-bold text-foreground lowercase tracking-wider">
          © {new Date().getFullYear()} {profile.name.toLowerCase()}  all rights reserved.
        </p>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-6"
        >
          {footerLinks.map((link) => (
            <Magnetic key={link.href}>
              <Link
                href={link.href}
                className="interactive text-sm font-bold lowercase tracking-wider text-foreground/80 hover:text-[#FE7F2D] transition-colors"
              >
                {link.label.toLowerCase()}
              </Link>
            </Magnetic>
          ))}
        </nav>
      </div>
    </footer>
  );
}