"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { navigation } from "@/data/navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function HeaderActions() {
  const pathname = usePathname();

  const checkIsActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        aria-label="Primary navigation"
        className="hidden items-center gap-1 md:flex"
      >
        {navigation.map((item) => {
          const isActive = checkIsActive(item.href);

          return (
            <Button
              key={item.href}
              variant={isActive ? "default" : "ghost"}
              className={`font-bold transition-all ${
                isActive
                  ? "bg-[#FE7F2D] text-black hover:bg-[#FE7F2D]/90 shadow-[2px_2px_0px_0px_#000000]"
                  : ""
              }`}
              asChild
            >
              <Link href={item.href}>{item.label}</Link>
            </Button>
          );
        })}
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open navigation menu"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>

          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Navigation</SheetTitle>
            </SheetHeader>

            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-2 px-4 mt-6"
            >
              {navigation.map((item) => {
                const isActive = checkIsActive(item.href);

                return (
                  <Button
                    key={item.href}
                    variant={isActive ? "default" : "ghost"}
                    className={`justify-start font-bold ${
                      isActive
                        ? "bg-[#FE7F2D] text-black hover:bg-[#FE7F2D]/90 shadow-[2px_2px_0px_0px_#000000]"
                        : ""
                    }`}
                    asChild
                  >
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                );
              })}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}