"use client";

import ReactMarkdown from "react-markdown";
import type { Strategy } from "@/types";

export default function StrategyView({ strategy }: { strategy: Strategy }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
      {/* Summary */}
      <div
        style={{
          border: "1px solid var(--border-visible)",
          borderRadius: "12px",
          padding: "24px",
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
            margin: "0 0 12px 0",
          }}
        >
          Strategic Summary
        </h2>
        <p
          style={{
            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
            fontSize: "16px",
            lineHeight: 1.6,
            color: "var(--text-primary)",
            margin: 0,
          }}
        >
          {strategy.summary}
        </p>
      </div>

      {/* Audiences */}
      {strategy.audiences.length > 0 && (
        <div>
          <h2
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-secondary)",
              margin: "0 0 16px 0",
            }}
          >
            Target Audiences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {strategy.audiences.map((audience) => (
              <div
                key={audience.segment}
                style={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  padding: "20px",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "var(--text-display)",
                    margin: "0 0 8px 0",
                  }}
                >
                  {audience.segment}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                    fontSize: "13px",
                    lineHeight: 1.5,
                    color: "var(--text-secondary)",
                    margin: "0 0 12px 0",
                  }}
                >
                  {audience.description}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {audience.platforms.map((p) => (
                    <span
                      key={p}
                      style={{
                        padding: "2px 10px",
                        borderRadius: "999px",
                        border: "1px solid var(--border-visible)",
                        fontFamily: "var(--font-space-mono), monospace",
                        fontSize: "10px",
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Positioning */}
      {strategy.positioning && (
        <div>
          <h2
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-secondary)",
              margin: "0 0 12px 0",
            }}
          >
            Positioning
          </h2>
          <p
            style={{
              fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
              fontSize: "15px",
              lineHeight: 1.6,
              color: "var(--text-primary)",
              borderLeft: "2px solid var(--border-visible)",
              paddingLeft: "16px",
              margin: 0,
            }}
          >
            {strategy.positioning}
          </p>
        </div>
      )}

      {/* Channels */}
      {strategy.channels.length > 0 && (
        <div>
          <h2
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-secondary)",
              margin: "0 0 12px 0",
            }}
          >
            Channels
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {strategy.channels.map((ch) => (
              <span
                key={ch}
                style={{
                  padding: "6px 16px",
                  borderRadius: "999px",
                  border: "1px solid var(--border-visible)",
                  fontFamily: "var(--font-space-mono), monospace",
                  fontSize: "11px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--text-primary)",
                }}
              >
                {ch}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Full strategy doc (markdown) */}
      {strategy.doc && (
        <div>
          <h2
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-secondary)",
              margin: "0 0 16px 0",
            }}
          >
            Full Strategy Document
          </h2>
          <div
            style={{
              border: "1px solid var(--border)",
              borderRadius: "12px",
              padding: "24px",
              backgroundColor: "var(--surface)",
            }}
            className="prose prose-sm max-w-none
              prose-headings:font-medium prose-headings:tracking-tight
              prose-p:leading-relaxed
              prose-ul:leading-relaxed
              prose-li:leading-relaxed
              prose-hr:border-[var(--border)]
              prose-a:text-[var(--interactive)]"
          >
            <ReactMarkdown>{strategy.doc}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}
