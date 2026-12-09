import Link from "next/link";
import type { ReactNode } from "react";
import { GlassLayer } from "@/components/liquid-glass";

interface ButtonProps {
  children: ReactNode;
  /** primary: the one filled action. secondary: clear glass. */
  variant?: "primary" | "secondary";
  /** With href it renders a link, without it a button. */
  href?: string;
  type?: "button" | "submit";
  className?: string;
}

// The site's one button. Liquid glass draws it; the CSS look stays as the fallback.
export default function Button({
  children,
  variant = "primary",
  href,
  type = "button",
  className = "",
}: ButtonProps) {
  const classes = `btn ${
    variant === "primary"
      ? "btn--primary"
      : "btn--secondary data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"
  } ${className}`;

  // The glass layer must be the host's first child.
  const content = (
    <>
      {variant === "primary" ? (
        <GlassLayer material="tinted" />
      ) : (
        <GlassLayer material="clear" tint={0.3} blur={6} />
      )}
      {children}
    </>
  );

  if (!href) {
    return (
      <button type={type} data-glass-host="" className={classes}>
        {content}
      </button>
    );
  }

  const external = /^(https?:|mailto:)/.test(href);
  if (external) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        data-glass-host=""
        className={classes}
        {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} data-glass-host="" className={classes}>
      {content}
    </Link>
  );
}
