"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, User, Briefcase, BookOpen, Mail, Sun, Moon } from "lucide-react";
import { SiGithub, SiLinkerd } from "@icons-pack/react-simple-icons";
import { Magnetic } from "@/components/common/Magnetic";

const navItems = [
  { label: "Home", href: "/", icon: House },
  { label: "About", href: "/about", icon: User },
  { label: "Projects", href: "/projects", icon: Briefcase },
  { label: "Blog", href: "/blog", icon: BookOpen },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: SiGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/",
    icon: SiLinkerd,
  },
  {
    label: "Email",
    href: "mailto:your@email.com",
    icon: Mail,
  },
];

export function SocialRail() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    requestAnimationFrame(() => {
      setMounted(true);
      setTheme(isDark ? "dark" : "light");
    });
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    setTheme(nextTheme);
  };

  const checkIsActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside
      aria-label="Site Navigation and Socials"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 lg:bottom-auto lg:top-1/2 lg:right-8 lg:left-auto lg:-translate-y-1/2 lg:translate-x-0 z-50 pointer-events-none"
    >
      <div className="pointer-events-auto flex flex-row lg:flex-col items-center gap-0.5 sm:gap-1.5 p-1 sm:p-2 bg-white/90 dark:bg-black/80 backdrop-blur-md border-2 border-black dark:border-[#DEDFE0] shadow-[3px_3px_0px_0px_#000000] lg:shadow-[4px_4px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#DEDFE0] rounded-full">
        {/* Navigation Section */}
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = checkIsActive(item.href);

          return (
            <Magnetic key={item.href}>
              <Link
                href={item.href}
                aria-label={item.label}
                className={`interactive p-1.5 sm:p-2.5 rounded-full transition-all duration-250 ease-out outline-none flex items-center justify-center ${
                  isActive
                    ? "bg-[#FE7F2D] text-black border border-black sm:border-2 shadow-[1px_1px_0px_0px_#000000]"
                    : "text-[#233D4D] dark:text-[#DEDFE0] hover:bg-[#EAECF0] dark:hover:bg-[#233D4D]"
                }`}
              >
                <Icon className="size-4 sm:size-5" />
              </Link>
            </Magnetic>
          );
        })}

        {/* Divider */}
        <div className="w-px h-5 lg:w-5 lg:h-px bg-black dark:bg-[#DEDFE0] mx-1 lg:mx-0 lg:my-1 opacity-40" />

        {/* Socials Section */}
        {socialLinks.map((social) => {
          const Icon = social.icon;

          return (
            <Magnetic key={social.label}>
              <a
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive p-1.5 sm:p-2.5 rounded-full text-[#233D4D] dark:text-[#DEDFE0] hover:bg-[#EAECF0] dark:hover:bg-[#233D4D] transition-all duration-250 ease-out outline-none flex items-center justify-center"
              >
                <Icon size={16} className="sm:w-[18px] sm:h-[18px]" />
              </a>
            </Magnetic>
          );
        })}

        {/* Divider */}
        <div className="w-px h-5 lg:w-5 lg:h-px bg-black dark:bg-[#DEDFE0] mx-1 lg:mx-0 lg:my-1 opacity-40" />

        {/* Theme Toggle Button */}
        <Magnetic>
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="interactive p-1.5 sm:p-2.5 rounded-full text-[#233D4D] dark:text-[#DEDFE0] hover:bg-[#EAECF0] dark:hover:bg-[#233D4D] transition-all duration-250 ease-out outline-none cursor-pointer flex items-center justify-center"
          >
            {mounted && theme === "dark" ? (
              <Sun className="size-4 sm:size-[18px]" />
            ) : (
              <Moon className="size-4 sm:size-[18px]" />
            )}
          </button>
        </Magnetic>
      </div>
    </aside>
  );
}