import type { ContentStatus, ProjectStatus } from "@/types";

const statusConfig: Record<
  ContentStatus | ProjectStatus,
  { label: string; color: string; borderColor: string }
> = {
  draft:     { label: "DRAFT",     color: "var(--text-disabled)",   borderColor: "var(--border-visible)" },
  approved:  { label: "APPROVED",  color: "var(--warning)",         borderColor: "var(--warning)" },
  published: { label: "PUBLISHED", color: "var(--success)",         borderColor: "var(--success)" },
  active:    { label: "ACTIVE",    color: "var(--success)",         borderColor: "var(--success)" },
  paused:    { label: "PAUSED",    color: "var(--text-disabled)",   borderColor: "var(--border-visible)" },
  completed: { label: "COMPLETED", color: "var(--text-secondary)",  borderColor: "var(--border-visible)" },
  archived:  { label: "ARCHIVED",  color: "var(--text-disabled)",   borderColor: "var(--border-visible)" },
};

export default function StatusBadge({
  status,
}: {
  status: ContentStatus | ProjectStatus;
}) {
  const config = statusConfig[status] ?? statusConfig.draft;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 10px",
        borderRadius: "999px",
        border: `1px solid ${config.borderColor}`,
        fontFamily: "var(--font-space-mono), monospace",
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: config.color,
        backgroundColor: "transparent",
        whiteSpace: "nowrap",
      }}
    >
      {config.label}
    </span>
  );
}
