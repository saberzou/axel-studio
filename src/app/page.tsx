import { getAllProjects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

export default function DashboardPage() {
  const projects = getAllProjects();

  return (
    <div className="px-6 py-10 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <h1
          style={{
            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
            fontSize: "24px",
            fontWeight: 500,
            color: "var(--text-display)",
            letterSpacing: "-0.01em",
            margin: 0,
          }}
        >
          Projects
        </h1>
        <p
          className="label-mono"
          style={{ marginTop: "6px" }}
        >
          {projects.length} {projects.length === 1 ? "project" : "projects"} active
        </p>
      </div>

      {/* Grid */}
      {projects.length === 0 ? (
        <div
          style={{
            border: "1px solid var(--border-visible)",
            borderRadius: "12px",
            padding: "64px 32px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: "11px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-secondary)",
              margin: 0,
            }}
          >
            No projects yet
          </p>
          <p
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: "11px",
              letterSpacing: "0.04em",
              color: "var(--text-disabled)",
              marginTop: "8px",
            }}
          >
            Add a JSON file to <code>src/data/projects/</code>
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
