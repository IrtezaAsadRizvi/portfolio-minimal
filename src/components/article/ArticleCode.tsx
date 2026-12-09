"use client";

import { useState } from "react";
import Icon from "@/components/Icon";

interface ArticleCodeProps {
  language?: string;
  code: string;
}

// Fenced code block with a language label and a copy button.
export default function ArticleCode({ language, code }: ArticleCodeProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard can be blocked; nothing useful to do.
    }
  };

  return (
    <figure className="article-code">
      <figcaption className="flex items-center justify-between px-4 py-2 border-b border-outline-variant/40">
        <span className="label font-mono">
          {language ?? "code"}
        </span>
        <button
          type="button"
          onClick={copy}
          className="label inline-flex items-center gap-1.5 h-8 hover:text-accent transition-colors duration-150"
        >
          {copied && <Icon name="check" size={14} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </figcaption>
      <pre>
        <code>{code}</code>
      </pre>
    </figure>
  );
}
