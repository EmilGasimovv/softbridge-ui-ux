import * as React from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#1B4332] text-[#FAF9F6] hover:bg-[#143326] focus-visible:ring-[#1B4332]",
  secondary:
    "bg-[#B4652E] text-[#FAF9F6] hover:bg-[#9A5423] focus-visible:ring-[#B4652E]",
  outline:
    "border border-[#1B4332]/25 bg-white text-[#18181B] hover:border-[#1B4332] hover:bg-[#1B4332]/5 focus-visible:ring-[#1B4332]",
  ghost:
    "bg-transparent text-[#18181B] hover:bg-[#18181B]/5 focus-visible:ring-[#18181B]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm rounded-lg gap-1.5",
  md: "h-11 px-5 text-sm font-medium rounded-xl gap-2",
  lg: "h-12 px-6 text-base font-medium rounded-xl gap-2.5",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      fullWidth = false,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
