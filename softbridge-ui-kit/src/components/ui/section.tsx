import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  muted?: boolean;
}

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  muted = false,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-14 sm:py-20",
        muted ? "bg-[#F3F1EC]/65" : "bg-[#FAF9F6]",
        className
      )}
      {...props}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title || subtitle) && (
          <div className="mb-8 max-w-2xl sm:mb-10">
            {eyebrow && (
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B4652E]">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] sm:text-base">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
