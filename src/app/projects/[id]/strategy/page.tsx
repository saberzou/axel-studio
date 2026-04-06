import { notFound } from "next/navigation";
import Link from "next/link";
import { getProject } from "@/lib/data";
import StrategyView from "@/components/StrategyView";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function StrategyPage({ params }: Props) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  return (
    <div className="px-6 py-10 max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontFamily: "var(--font-space-mono), monospace",
          fontSize: "11px",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          marginBottom: "32px",
        }}
      >
        <Link
          href="/"
          style={{ color: "var(--text-secondary)", textDecoration: "none" }}
          className="hover:text-[var(--text-primary)] transition-colors"
        >
          Projects
        </Link>
        <span style={{ color: "var(--text-disabled)" }}>/</span>
        <Link
          href={`/projects/${project.id}`}
          style={{ color: "var(--text-secondary)", textDecoration: "none" }}
          className="hover:text-[var(--text-primary)] transition-colors"
        >
          {project.name}
        </Link>
        <span style={{ color: "var(--text-disabled)" }}>/</span>
        <span style={{ color: "var(--text-primary)" }}>Strategy</span>
      </div>

      {/* Header */}
      <div style={{ marginBottom: "48px" }}>
        <h1
          style={{
            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
            fontSize: "28px",
            fontWeight: 500,
            color: "var(--text-display)",
            letterSpacing: "-0.02em",
            margin: "0 0 6px 0",
          }}
        >
          Strategy
        </h1>
        <p
          style={{
            fontFamily: "var(--font-space-mono), monospace",
            fontSize: "12px",
            letterSpacing: "0.04em",
            color: "var(--text-secondary)",
            margin: 0,
          }}
        >
          {project.name} · {project.client}
        </p>
      </div>

      <StrategyView strategy={project.strategy} />
    </div>
  );
}
