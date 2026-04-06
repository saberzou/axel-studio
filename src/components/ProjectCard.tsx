import Link from "next/link";
import type { ProjectSummary } from "@/types";
import StatusBadge from "./StatusBadge";

export default function ProjectCard({ project }: { project: ProjectSummary }) {
  return (
    <Link href={`/projects/${project.id}`} className="project-card">
      <div style={{ padding: "20px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", marginBottom: "16px" }}>
          <div style={{ minWidth: 0 }}>
            <h3
              style={{
                fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                fontSize: "15px",
                fontWeight: 500,
                color: "var(--text-display)",
                letterSpacing: "-0.01em",
                margin: 0,
                lineHeight: 1.3,
              }}
            >
              {project.name}
            </h3>
            <p
              style={{
                fontFamily: "var(--font-space-mono), monospace",
                fontSize: "11px",
                letterSpacing: "0.04em",
                color: "var(--text-secondary)",
                marginTop: "4px",
              }}
            >
              {project.client}
            </p>
          </div>
          <StatusBadge status={project.status} />
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontFamily: "var(--font-space-mono), monospace",
            fontSize: "11px",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "var(--text-disabled)",
          }}
        >
          <span>{project.contentCount} ITEMS</span>
          <span>{formatDate(project.updated)}</span>
        </div>

        {/* Voice tags */}
        {project.brand.voice.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "14px" }}>
            {project.brand.voice.map((v) => (
              <span
                key={v}
                style={{
                  padding: "3px 10px",
                  borderRadius: "999px",
                  border: "1px solid var(--border-visible)",
                  fontFamily: "var(--font-space-mono), monospace",
                  fontSize: "10px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--text-secondary)",
                }}
              >
                {v}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}
