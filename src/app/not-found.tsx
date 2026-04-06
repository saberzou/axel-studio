import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-[calc(100vh-57px)] flex items-center justify-center px-4"
      style={{ backgroundColor: "var(--black)" }}
    >
      <div style={{ textAlign: "center" }}>
        <p
          style={{
            fontFamily: "var(--font-space-mono), monospace",
            fontSize: "72px",
            fontWeight: 700,
            color: "var(--border-visible)",
            lineHeight: 1,
            letterSpacing: "-0.03em",
            margin: "0 0 24px 0",
          }}
        >
          404
        </p>
        <h1
          style={{
            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
            fontSize: "18px",
            fontWeight: 500,
            color: "var(--text-primary)",
            margin: "0 0 8px 0",
          }}
        >
          Not found
        </h1>
        <p
          style={{
            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
            fontSize: "14px",
            color: "var(--text-secondary)",
            margin: "0 0 32px 0",
          }}
        >
          This page doesn&apos;t exist or was moved.
        </p>
        <Link href="/" className="btn-secondary">
          ← Back to Projects
        </Link>
      </div>
    </div>
  );
}
