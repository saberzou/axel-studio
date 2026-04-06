"use client";

import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "5px",
        padding: "4px 12px",
        borderRadius: "999px",
        border: "1px solid var(--border-visible)",
        background: "transparent",
        fontFamily: "var(--font-space-mono), monospace",
        fontSize: "10px",
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        color: copied ? "var(--success)" : "var(--text-secondary)",
        borderColor: copied ? "var(--success)" : "var(--border-visible)",
        cursor: "pointer",
        transition: "color 150ms ease-out, border-color 150ms ease-out",
      }}
      title="Copy to clipboard"
    >
      {copied ? "[COPIED]" : "COPY"}
    </button>
  );
}
