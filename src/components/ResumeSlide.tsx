"use client";

import { GlassSlideToConfirm } from "@/components/liquid-glass";

interface ResumeSlideProps {
  /** Where the resume lives. */
  href: string;
  /** The text in the track. */
  label: string;
}

// The resume action as a slide-to-confirm: drag the glass thumb to the end to open it.
// It fills its parent's width, so the button above it can match.
export default function ResumeSlide({ href, label }: ResumeSlideProps) {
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
      icon={<span className="size-7 rounded-md bg-current" />}
      resetAfter={2500}
      fillClassName="bg-accent text-background"
      className="focus-visible:ring-accent! focus-visible:ring-offset-background!"
    >
      {label}
    </GlassSlideToConfirm>
  );
}
