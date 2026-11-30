import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "default" | "primary" | "accent" | "outline";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const badgeStyles: Record<BadgeVariant, string> = {
  default: "bg-[#F3F1EC] text-[#18181B] border-transparent",
  primary: "bg-[#1B4332]/10 text-[#1B4332] border-[#1B4332]/20",
  accent: "bg-[#B4652E]/12 text-[#9A5423] border-[#B4652E]/25",
  outline: "bg-white text-[#52525B] border-[#18181B]/15",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-tight",
        badgeStyles[variant],
        className
      )}
      {...props}
    />
  );
}
