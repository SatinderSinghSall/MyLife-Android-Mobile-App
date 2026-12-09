import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    // Base layout
    "group relative inline-flex items-center justify-center gap-2.5",
    "whitespace-nowrap rounded-xl font-semibold tracking-[-0.01em]",

    // Interaction
    "select-none transition-all duration-200 ease-out",
    "focus-visible:outline-none focus-visible:ring-2",
    "focus-visible:ring-brand focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",

    // Icon handling
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",

    // Motion preference
    "motion-reduce:transition-none",
  ],
  {
    variants: {
      variant: {
        primary: [
          "border border-transparent",
          "bg-gradient-to-b from-brand to-brand-dark",
          "text-white",
          "shadow-[0_2px_5px_rgba(80,48,170,0.12),0_6px_16px_rgba(112,70,232,0.18)]",
          "hover:-translate-y-0.5",
          "hover:shadow-[0_4px_10px_rgba(80,48,170,0.15),0_10px_24px_rgba(112,70,232,0.24)]",
          "active:translate-y-0 active:scale-[0.98]",
        ].join(" "),

        secondary: [
          "border border-brand/10",
          "bg-brand-light text-brand-dark",
          "shadow-sm shadow-brand/5",
          "hover:-translate-y-0.5",
          "hover:border-brand/20 hover:bg-[#E9E1FF]",
          "hover:shadow-md hover:shadow-brand/10",
          "active:translate-y-0 active:scale-[0.98]",
        ].join(" "),

        outline: [
          "border border-border bg-white",
          "text-foreground",
          "shadow-sm shadow-black/[0.02]",
          "hover:-translate-y-0.5",
          "hover:border-brand/40 hover:bg-brand-soft",
          "hover:shadow-md hover:shadow-brand/5",
          "active:translate-y-0 active:scale-[0.98]",
        ].join(" "),

        ghost: [
          "border border-transparent",
          "bg-transparent text-foreground-secondary",
          "hover:bg-brand-soft hover:text-brand-dark",
          "active:scale-[0.98]",
        ].join(" "),

        link: [
          "h-auto rounded-none p-0",
          "text-brand underline-offset-4",
          "decoration-brand/40",
          "hover:text-brand-dark hover:underline",
        ].join(" "),
      },

      size: {
        sm: "h-9 rounded-lg px-3.5 text-xs",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-sm",
        xl: "h-14 rounded-2xl px-8 text-base",
        icon: "size-10 rounded-xl p-0",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
