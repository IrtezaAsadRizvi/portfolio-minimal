"use client";

import { GlassSlideToConfirm } from "@/components/liquid-glass";

interface GamesSlideProps {
  /** Where the games live. */
  href: string;
  /** The text in the track. */
  label: string;
}

// A game controller silhouette: one filled shape, with the d-pad and two buttons cut out of it.
function Controller() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" clipRule="evenodd" aria-hidden="true">
      <path d="M7 6h10a5 5 0 0 1 4.9 4l1 5.5a2.6 2.6 0 0 1-4.6 2.1L16.5 15h-9l-1.8 2.6a2.6 2.6 0 0 1-4.6-2.1l1-5.5A5 5 0 0 1 7 6zM7.25 8.5v1.25H6v1.5h1.25v1.25h1.5v-1.25H10v-1.5H8.75V8.5zM14 11.5a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM16.5 9.5a1 1 0 1 0 2 0a1 1 0 1 0-2 0z" />
    </svg>
  );
}

// The games link as a slide-to-confirm: drag the glass thumb to the end to open it.
// It fills its parent's width, so the button above it can match.
export default function GamesSlide({ href, label }: GamesSlideProps) {
  const open = () => {
    // No "noopener" flag here: with it window.open always returns null, which looked like a blocked popup.
    const tab = window.open(href, "_blank");
    if (tab) tab.opener = null;
    // A blocked popup falls back to opening in this tab.
    else window.location.assign(href);
  };

  return (
    <GlassSlideToConfirm
      onConfirm={open}
      size="xl"
      fill={false}
      mirror
      icon={<Controller />}
      resetAfter={2500}
      fillClassName="bg-accent text-background"
      className="focus-visible:ring-accent! focus-visible:ring-offset-background! [&_svg]:size-10!"
    >
      {label}
    </GlassSlideToConfirm>
  );
}
