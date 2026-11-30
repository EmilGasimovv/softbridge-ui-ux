import * as React from "react";
import { Instagram } from "lucide-react";
import { ContactInfo, NavItem } from "@/types/landing";

export interface FooterProps {
  contact: ContactInfo;
  navItems: NavItem[];
}

export function Footer({ contact, navItems }: FooterProps) {
  return (
    <footer className="border-t border-[#18181B]/10 bg-[#FAF9F6] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-base font-bold text-[#18181B]">
            {contact.brandName}
          </p>
          {contact.tagline && (
            <p className="mt-1 text-xs text-[#52525B]">{contact.tagline}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-[#52525B] hover:text-[#18181B]"
            >
              {item.label}
            </a>
          ))}

          {contact.instagramUrl && (
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#18181B]/10 bg-white px-3 py-1.5 text-xs font-medium text-[#18181B] hover:border-[#1B4332]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#B4652E]" />
              {contact.instagramHandle || "Instagram"}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
