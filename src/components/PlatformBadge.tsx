import type { Platform } from "@/types";

const platformConfig: Record<Platform, { label: string; icon: string }> = {
  tiktok:      { label: "TikTok",   icon: "♪" },
  instagram:   { label: "Instagram", icon: "◎" },
  linkedin:    { label: "LinkedIn",  icon: "in" },
  x:           { label: "X",         icon: "✕" },
  xiaohongshu: { label: "小红书",    icon: "✿" },
  facebook:    { label: "Facebook",  icon: "f" },
  youtube:     { label: "YouTube",   icon: "▶" },
};

export default function PlatformBadge({
  platform,
  size = "sm",
}: {
  platform: Platform;
  size?: "sm" | "md";
}) {
  const config = platformConfig[platform];
  const fontSize = size === "md" ? "14px" : "12px";
  const iconSize = size === "md" ? "18px" : "14px";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
      <span
        style={{
          fontFamily: "var(--font-space-mono), monospace",
          fontSize: iconSize,
          color: "var(--text-secondary)",
          lineHeight: 1,
          width: size === "md" ? "20px" : "16px",
          textAlign: "center",
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        {config.icon}
      </span>
      <span
        style={{
          fontFamily: "var(--font-space-mono), monospace",
          fontSize: fontSize,
          letterSpacing: "0.04em",
          color: "var(--text-primary)",
          fontWeight: 400,
        }}
      >
        {config.label}
      </span>
    </div>
  );
}
