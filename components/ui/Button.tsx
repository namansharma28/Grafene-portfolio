import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", disabled, children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 " +
      "active:scale-[0.98] focus:outline-none disabled:opacity-50 disabled:pointer-events-none " +
      "rounded-full cursor-pointer font-sans whitespace-nowrap";

    const variants: Record<string, string> = {
      primary:
        "bg-[#FF4B33] text-white border-[2px] border-[#FF4B33] hover:bg-[#e63920] hover:border-[#e63920]",
      secondary:
        "bg-transparent text-white border-[2px] border-white/80 hover:bg-white/10 hover:border-white",
      outline:
        "bg-transparent text-white border-[2px] border-zinc-700 hover:border-[#FF4B33] hover:text-[#FF4B33]",
      ghost:
        "bg-transparent text-zinc-300 border-[2px] border-transparent hover:text-white hover:bg-white/5",
    };

    const sizes: Record<string, string> = {
      sm: "h-9 px-5 text-xs sm:text-sm",
      md: "h-11 px-6 text-sm",
      lg: "h-12 px-8 text-base",
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
