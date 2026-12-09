"use client";

import type { TrainingItemData } from "./TrainingModal";

interface TrainingItemProps {
  item: TrainingItemData;
  onSelect: (item: TrainingItemData) => void;
}

// One row of the training list: the whole row opens the certificate.
export default function TrainingItem({ item, onSelect }: TrainingItemProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`${item.viewLabel.replace(/[→←]/g, "").trim()}: ${item.title}`}
      className="row-link w-full text-start cursor-pointer"
    >
      <article>
        <div className="flex gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.providerIcon}
            alt=""
            width={40}
            height={40}
            loading="lazy"
            decoding="async"
            className="mt-0.5 w-10 h-10 shrink-0 object-contain"
          />
          <div className="min-w-0">
            <h3 className="row-title text-h3 font-medium text-primary">{item.title}</h3>
            <p className="mt-1 text-on-surface-variant">
              {item.provider} · {item.tag}
            </p>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-on-surface max-w-[62ch]">{item.description}</p>
          <span className="link inline-block mt-3 text-accent">{item.viewLabel}</span>
        </div>
        <span className="label block mt-3 tabular-nums">
          {item.period}
        </span>
      </article>
    </button>
  );
}
