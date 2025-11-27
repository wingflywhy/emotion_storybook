import * as React from "react";
import { cn } from "../../lib/utils";
import { Link, type LinkProps } from "react-router-dom";

interface NavLinkProps extends LinkProps {
  active?: boolean;
  className?: string;
}

const NavLink = React.forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ className, active = false, ...props }, ref) => {
    return (
      <Link
        ref={ref}
        className={cn(
          "relative inline-flex items-center justify-center px-1 py-2 text-sm font-medium transition-colors hover:text-primary-cyan",
          active && "text-primary-cyan",
          active && "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-gradient-to-r after:from-primary-cyan after:to-primary-purple",
          className
        )}
        {...props}
      />
    );
  }
);
NavLink.displayName = "NavLink";

export { NavLink };