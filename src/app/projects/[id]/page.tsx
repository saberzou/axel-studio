import { notFound } from "next/navigation";
import Link from "next/link";
import { getProject, getProjectsByPlatform } from "@/lib/data";
import ContentCard from "@/components/ContentCard";
import StatusBadge from "@/components/StatusBadge";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  const byPlatform = getProjectsByPlatform(project);
  const platformOrder = [
    "tiktok",
    "instagram",
    "xiaohongshu",
    "linkedin",
    "x",
    "facebook",
    "youtube",
  ];
  const sortedPlatforms = Object.keys(byPlatform).sort(
    (a, b) => platformOrder.indexOf(a) - platformOrder.indexOf(b)
  );

  const draftCount = project.content.filter((c) => c.status === "draft").length;
  const approvedCount = project.content.filter((c) => c.status === "approved").length;
  const publishedCount = project.content.filter((c) => c.status === "published").length;

  return (
    <div className="px-6 py-10 max-w-6xl mx-auto">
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
        <span style={{ color: "var(--text-primary)" }}>{project.name}</span>
      </div>

      {/* Project header */}
      <div style={{ marginBottom: "40px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
              <h1
                style={{
                  fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                  fontSize: "28px",
                  fontWeight: 500,
                  color: "var(--text-display)",
                  letterSpacing: "-0.02em",
                  margin: 0,
                }}
              >
                {project.name}
              </h1>
              <StatusBadge status={project.status} />
            </div>
            <p
              style={{
                fontFamily: "var(--font-space-mono), monospace",
                fontSize: "12px",
                letterSpacing: "0.04em",
                color: "var(--text-secondary)",
                margin: 0,
              }}
            >
              {project.client}
            </p>
            {project.brand.tagline && (
              <p
                style={{
                  fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                  fontSize: "13px",
                  color: "var(--text-secondary)",
                  fontStyle: "italic",
                  marginTop: "6px",
                }}
              >
                &ldquo;{project.brand.tagline}&rdquo;
              </p>
            )}
          </div>
          <Link
            href={`/projects/${project.id}/strategy`}
            className="btn-secondary"
          >
            <span>◈</span>
            <span>View Strategy</span>
          </Link>
        </div>

        {/* Strategy summary */}
        {project.strategy.summary && (
          <div
            style={{
              marginTop: "24px",
              border: "1px solid var(--border-visible)",
              borderRadius: "12px",
              padding: "20px 24px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-space-mono), monospace",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--text-secondary)",
                margin: "0 0 10px 0",
              }}
            >
              Strategy
            </p>
            <p
              style={{
                fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                fontSize: "14px",
                lineHeight: 1.6,
                color: "var(--text-primary)",
                margin: 0,
              }}
            >
              {project.strategy.summary}
            </p>
          </div>
        )}

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            marginTop: "20px",
            fontFamily: "var(--font-space-mono), monospace",
            fontSize: "11px",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: "var(--text-secondary)" }}>{project.content.length} TOTAL</span>
          {draftCount > 0 && (
            <span style={{ color: "var(--text-disabled)" }}>{draftCount} DRAFT</span>
          )}
          {approvedCount > 0 && (
            <span style={{ color: "var(--warning)" }}>{approvedCount} APPROVED</span>
          )}
          {publishedCount > 0 && (
            <span style={{ color: "var(--success)" }}>{publishedCount} PUBLISHED</span>
          )}
        </div>
      </div>

      {/* Content by platform */}
      <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
        {sortedPlatforms.map((platform) => {
          const items = byPlatform[platform];
          return (
            <section key={platform}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "12px",
                  marginBottom: "16px",
                  paddingBottom: "10px",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <h2
                  style={{
                    fontFamily: "var(--font-space-mono), monospace",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--text-secondary)",
                    margin: 0,
                  }}
                >
                  {platform === "xiaohongshu" ? "小红书" : platform}
                </h2>
                <span
                  style={{
                    fontFamily: "var(--font-space-mono), monospace",
                    fontSize: "10px",
                    letterSpacing: "0.04em",
                    color: "var(--text-disabled)",
                  }}
                >
                  {items.length} {items.length === 1 ? "post" : "posts"}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {items.map((item) => (
                  <ContentCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
