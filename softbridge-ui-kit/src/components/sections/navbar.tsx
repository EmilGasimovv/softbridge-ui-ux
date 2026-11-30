"use client";

import * as React from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { NavItem } from "@/types/landing";
import { Button } from "@/components/ui/button";

export interface NavbarProps {
  brandName: string;
  navItems: NavItem[];
  ctaLabel?: string;
  ctaHref: string;
}

export function Navbar({
  brandName,
  navItems,
  ctaLabel = "Masa bron et",
  ctaHref,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#18181B]/10 bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-[#18181B]"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1B4332]" />
          <span>{brandName}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#52525B] transition-colors hover:text-[#18181B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a href={ctaHref} target="_blank" rel="noreferrer">
            <Button size="sm" variant="primary">
              <MessageCircle className="h-4 w-4" />
              {ctaLabel}
            </Button>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Menyunu aç"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#18181B]/10 bg-white text-[#18181B] md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#18181B]/10 bg-[#FAF9F6] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#18181B] hover:bg-[#F3F1EC]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={ctaHref}
              target="_blank"
              rel="noreferrer"
              className="mt-1"
              onClick={() => setMobileOpen(false)}
            >
              <Button fullWidth variant="primary">
                <MessageCircle className="h-4 w-4" />
                {ctaLabel}
              </Button>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
