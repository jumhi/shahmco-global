import { forwardRef, type ReactNode, type HTMLAttributes } from "react";
import clsx from "clsx";

interface Props extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  intensity?: "base" | "strong";
  padding?: "sm" | "md" | "lg";
  interactive?: boolean;
}

const padMap = { sm: "20px", md: "28px", lg: "36px" } as const;

export const GlassCard = forwardRef<HTMLDivElement, Props>(function GlassCard(
  { children, intensity = "base", padding = "md", interactive = false, className, style, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      className={clsx(intensity === "strong" ? "glass-hi" : "glass", interactive && "glass-hover", className)}
      style={{ padding: padMap[padding], ...style }}
      {...rest}
    >
      {children}
    </div>
  );
});
