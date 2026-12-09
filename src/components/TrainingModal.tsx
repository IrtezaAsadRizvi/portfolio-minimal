"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";

export interface TrainingItemData {
  slug: string;
  title: string;
  provider: string;
  providerIcon: string;
  category: string;
  tag: string;
  period: string;
  description: string;
  certificate: string;
  width: number;
  height: number;
  placeholder: string;
  viewLabel: string;
  downloadLabel: string;
  link?: string;
  linkLabel?: string;
}

interface TrainingModalProps {
  item: TrainingItemData | null;
  onClose: () => void;
}

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

function CertificatePreview({ item }: { item: TrainingItemData }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${item.placeholder})`,
          filter: "blur(42px)",
          transform: "scale(1.5)",
        }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.certificate}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover motion-safe:transition-[opacity,transform,filter] motion-safe:duration-1000 motion-safe:ease-out"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "scale(1)" : "scale(1.5)",
          filter: loaded ? "blur(0)" : "blur(42px)",
          willChange: "filter, transform, opacity",
        }}
        onLoad={() => setLoaded(true)}
      />
    </>
  );
}

export default function TrainingModal({ item, onClose }: TrainingModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!item) return;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKey);

    const focusTimer = window.setTimeout(() => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusables = dialog.querySelectorAll<HTMLElement>(FOCUSABLE);
      (focusables[0] ?? dialog).focus();
    }, 0);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = originalOverflow;
      window.clearTimeout(focusTimer);
      previouslyFocusedRef.current?.focus();
    };
  }, [item, onClose]);

  if (!item || typeof document === "undefined") return null;

  const dialog = (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      tabIndex={-1}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-background/80 backdrop-blur-xl p-4 md:p-12 outline-none"
      style={{ animation: "fadeIn 200ms ease-out forwards" }}
    >
      <div
        className="relative overflow-hidden rounded-(--r-md) shadow-2xl"
        style={{
          aspectRatio: `${item.width} / ${item.height}`,
          width: `min(56rem, calc(100svw - 2rem), calc((100svh - 11rem) * ${item.width} / ${item.height}))`,
        }}
      >
        <CertificatePreview key={item.slug} item={item} />
      </div>

      <div className="flex items-center gap-3">
        <a
          href={item.certificate}
          download
          aria-label={item.downloadLabel}
          title={item.downloadLabel}
          className="w-11 h-11 flex items-center justify-center rounded-full border border-outline-variant/60 bg-surface-container/70 text-primary hover:text-accent transition-colors duration-150"
        >
          <Icon name="download" size={20} />
        </a>

        {item.link && item.linkLabel && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.linkLabel}
            title={item.linkLabel}
            className="w-11 h-11 flex items-center justify-center rounded-full border border-outline-variant/60 bg-surface-container/70 text-primary hover:text-accent transition-colors duration-150"
          >
            <Icon name="arrowUpRight" size={20} />
          </a>
        )}
      </div>
    </div>
  );

  return createPortal(dialog, document.body);
}
