import * as React from "react";
import { ArrowRight, MessageCircle, MapPin } from "lucide-react";
import { HeroContent } from "@/types/landing";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface HeroSectionProps {
  content: HeroContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section className="border-b border-[#18181B]/8 bg-[#FAF9F6] py-12 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          {content.badge && (
            <Badge variant="primary" className="mb-4">
              <MapPin className="h-3.5 w-3.5" />
              {content.badge}
            </Badge>
          )}
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#18181B] sm:text-5xl">
            {content.title}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#52525B] sm:text-lg">
            {content.subtitle}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={content.primaryCtaHref}
              target={
                content.primaryCtaHref.startsWith("http") ? "_blank" : undefined
              }
              rel="noreferrer"
            >
              <Button size="lg" variant="primary" className="w-full sm:w-auto">
                <MessageCircle className="h-4 w-4" />
                {content.primaryCtaLabel}
              </Button>
            </a>

            {content.secondaryCtaLabel && content.secondaryCtaHref && (
              <a href={content.secondaryCtaHref}>
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  {content.secondaryCtaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
            )}
          </div>

          {content.highlights && content.highlights.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#18181B]/10 pt-6 sm:grid-cols-3">
              {content.highlights.map((item) => (
                <div key={item.label}>
                  <p className="text-lg font-semibold text-[#18181B]">
                    {item.value}
                  </p>
                  <p className="text-xs text-[#52525B]">{item.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-[#18181B]/10 bg-white p-2 shadow-sm">
            {content.imageUrl ? (
              <img
                src={content.imageUrl}
                alt={content.imageAlt || content.title}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl bg-[#1B4332]/8 p-6 text-center">
                <span className="rounded-full bg-[#1B4332] px-3 py-1 text-xs font-medium text-[#FAF9F6]">
                  Məkan Vizualları
                </span>
                <p className="mt-3 text-sm font-medium text-[#18181B]">
                  Restoranın əsas atmosfer fotosu buraya yerləşdirilir
                </p>
                <p className="mt-1 text-xs text-[#52525B]">
                  Tövsiyə olunan ölçü: 1200 × 900 px
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
