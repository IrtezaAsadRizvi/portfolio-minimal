import type { ReactNode } from "react";
import { GlassCard, type GlassOptics } from "@/components/liquid-glass";

interface PanelProps {
  children: ReactNode;
  /** On the outer box: where the card sits in its layout (grid span, margins). */
  className?: string;
}

// A fainter rim than the kit's default, so the card stays quiet on the dark page.
const CARD_GLASS: GlassOptics = { dark: { borderAlpha: 0.16 } };

// The site's card: liquid glass. It frosts whatever is behind it, such as a section's <Aura />.
export default function Panel({ children, className = "" }: PanelProps) {
  return (
    <div className={`relative isolate ${className}`}>
      {/* Not `live`: redrawing the backdrop every frame halved the page's frame rate. */}
      <GlassCard optics={CARD_GLASS} className="rounded-(--r-lg) h-full">
        {/* Clips the content to the card's corners without clipping the card's shadow. */}
        <div className="relative h-full overflow-hidden rounded-[inherit]">{children}</div>
      </GlassCard>
    </div>
  );
}
