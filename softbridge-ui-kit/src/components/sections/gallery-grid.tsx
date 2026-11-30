import * as React from "react";
import { GalleryItem } from "@/types/landing";
import { Section } from "@/components/ui/section";

export interface GalleryGridProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: GalleryItem[];
}

export function GalleryGrid({
  id = "gallery",
  eyebrow = "Məkan",
  title,
  subtitle,
  items,
}: GalleryGridProps) {
  return (
    <Section id={id} eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded-2xl border border-[#18181B]/10 bg-white shadow-[0_1px_2px_rgba(24,24,27,0.04)]"
          >
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.title}
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#F3F1EC] p-6 text-center">
                <span className="text-xs font-medium text-[#52525B]">
                  Foto əlavə olunacaq: {item.title}
                </span>
              </div>
            )}
            <div className="p-4">
              <h3 className="text-sm font-semibold text-[#18181B]">
                {item.title}
              </h3>
              {item.caption && (
                <p className="mt-1 text-xs text-[#52525B]">{item.caption}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
