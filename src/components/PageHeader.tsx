import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function PageHeader({
  eyebrow,
  title,
  em,
  titleSuffix,
  subtitle,
  align = "left",
  children,
}: {
  eyebrow: string;
  title: string;
  em?: string;
  titleSuffix?: string;
  subtitle?: string;
  align?: "left" | "center";
  children?: ReactNode;
}) {
  const centerStyle = align === "center" ? { textAlign: "center" as const, marginInline: "auto" } : {};
  return (
    <header className="container" style={{ paddingTop: 140, paddingBottom: 40, ...centerStyle }}>
      <Reveal>
        <div className="eyebrow" style={align === "center" ? { justifyContent: "center" } : undefined}>{eyebrow}</div>
      </Reveal>
      <Reveal delay={60}>
        <h1 className="h-display" style={centerStyle}>
          {title}
          {em ? <em>{em}</em> : null}
          {titleSuffix ? <> {titleSuffix}</> : null}
        </h1>
      </Reveal>
      <Reveal delay={100}>
        <div className="divider" style={align === "center" ? { marginInline: "auto" } : undefined} />
      </Reveal>
      {subtitle ? (
        <Reveal delay={140}>
          <p className="sub" style={align === "center" ? { marginInline: "auto" } : undefined}>{subtitle}</p>
        </Reveal>
      ) : null}
      {children}
    </header>
  );
}
