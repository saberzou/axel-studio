"use client";

export default function LanguageToggle({
  lang,
  onChange,
}: {
  lang: "en" | "cn";
  onChange: (lang: "en" | "cn") => void;
}) {
  return (
    <div
      style={{
        display: "inline-flex",
        border: "1px solid var(--border-visible)",
        borderRadius: "999px",
        overflow: "hidden",
      }}
    >
      {(["en", "cn"] as const).map((l) => {
        const active = lang === l;
        return (
          <button
            key={l}
            onClick={() => onChange(l)}
            style={{
              padding: "3px 10px",
              background: active ? "var(--text-display)" : "transparent",
              color: active ? "var(--surface)" : "var(--text-secondary)",
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              border: "none",
              cursor: "pointer",
              transition: "background 150ms ease-out, color 150ms ease-out",
            }}
          >
            {l === "en" ? "EN" : "中"}
          </button>
        );
      })}
    </div>
  );
}
