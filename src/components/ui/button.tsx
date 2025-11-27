import * as React from "react";
import { cn } from "../../lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "gradient";
  size?: "default" | "lg" | "sm";
}

const Button = React.forwardRef<
  HTMLButtonElement,
  ButtonProps
>(({ className, variant = "default", size = "default", ...props }, ref) => {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center rounded-md font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-black",
        {
          "bg-primary-cyan text-white hover:bg-primary-cyan/90 focus-visible:ring-primary-cyan":
            variant === "default",
          "bg-transparent text-white hover:bg-white/10 border border-primary-cyan/50 focus-visible:ring-primary-cyan":
            variant === "secondary",
          "bg-black/50 text-white border border-primary-cyan/30 hover:bg-black focus-visible:ring-primary-cyan":
            variant === "outline",
          "bg-gradient-custom text-white hover:opacity-90 focus-visible:ring-primary-cyan glow":
            variant === "gradient",
        },
        {
          "h-10 px-4 py-2 text-sm": size === "default",
          "h-11 px-6 py-2 text-base font-semibold": size === "lg",
          "h-9 px-3 py-1.5 text-xs": size === "sm",
        },
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Button.displayName = "Button";

export { Button };