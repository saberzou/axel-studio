"use client";

import { useState } from "react";
import type { ContentItem } from "@/types";
import PlatformBadge from "./PlatformBadge";
import StatusBadge from "./StatusBadge";
import CopyButton from "./CopyButton";
import LanguageToggle from "./LanguageToggle";

const CHAR_LIMITS: Record<string, number> = {
  tiktok: 2200,
  instagram: 2200,
  linkedin: 3000,
  x: 280,
  xiaohongshu: 1000,
  facebook: 63206,
  youtube: 5000,
};

export default function ContentCard({ item }: { item: ContentItem }) {
  const [lang, setLang] = useState<"en" | "cn">("en");
  const [showVideo, setShowVideo] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const charLimit = CHAR_LIMITS[item.platform] ?? 2200;
  const currentText = lang === "en" ? item.en : item.cn;
  const charPercent = Math.min(100, (currentText.charCount / charLimit) * 100);
  const isOverLimit = currentText.charCount > charLimit;
  const isWarning = !isOverLimit && charPercent > 80;

  const barColor = isOverLimit
    ? "var(--accent)"
    : isWarning
    ? "var(--warning)"
    : "var(--text-disabled)";

  return (
    <div
      style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "14px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Card header */}
      <div
        style={{
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          borderBottom: "1px solid var(--border)",
          backgroundColor: "var(--surface-raised)",
        }}
      >
        <PlatformBadge platform={item.platform} size="md" />
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <StatusBadge status={item.status} />
          <LanguageToggle lang={lang} onChange={setLang} />
        </div>
      </div>

      {/* Card body */}
      <div
        style={{
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          flex: 1,
        }}
      >
        {/* Text content */}
        <p
          style={{
            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
            fontSize: "14px",
            lineHeight: 1.6,
            color: "var(--text-primary)",
            margin: 0,
            whiteSpace: "pre-wrap",
          }}
        >
          {currentText.text}
        </p>

        {/* Character count — segmented bar */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              flex: 1,
              height: "4px",
              backgroundColor: "var(--border)",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${charPercent}%`,
                backgroundColor: barColor,
                transition: "width 200ms ease-out",
              }}
            />
          </div>
          <span
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: "10px",
              letterSpacing: "0.04em",
              color: isOverLimit ? "var(--accent)" : "var(--text-disabled)",
              whiteSpace: "nowrap",
            }}
          >
            {currentText.charCount}/{charLimit}
          </span>
        </div>

        {/* Pillar tag */}
        {item.pillar && (
          <span
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: "10px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-secondary)",
            }}
          >
            # {item.pillar}
          </span>
        )}

        {/* Notes */}
        {item.notes && (
          <p
            style={{
              fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
              fontSize: "12px",
              color: "var(--text-disabled)",
              borderTop: "1px solid var(--border)",
              paddingTop: "12px",
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            {item.notes}
          </p>
        )}

        {/* Video Proposal */}
        {item.videoProposal && (
          <div
            style={{
              borderTop: "1px solid var(--border)",
              paddingTop: "12px",
            }}
          >
            <button
              onClick={() => setShowVideo(!showVideo)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                fontFamily: "var(--font-space-mono), monospace",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--text-secondary)",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  transition: "transform 150ms ease-out",
                  transform: showVideo ? "rotate(90deg)" : "rotate(0deg)",
                  fontSize: "10px",
                }}
              >
                ▶
              </span>
              VIDEO PROPOSAL
            </button>
            {showVideo && (
              <div
                style={{
                  marginTop: "10px",
                  padding: "12px",
                  backgroundColor: "var(--surface-raised)",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                    fontSize: "13px",
                    lineHeight: 1.6,
                    color: "var(--text-primary)",
                    margin: 0,
                  }}
                >
                  {item.videoProposal}
                </p>
                <div style={{ marginTop: "8px", display: "flex", justifyContent: "flex-end" }}>
                  <CopyButton text={item.videoProposal} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Image Proposal */}
        {item.imageProposal && (
          <div
            style={{
              borderTop: item.videoProposal ? "none" : "1px solid var(--border)",
              paddingTop: item.videoProposal ? "0" : "12px",
            }}
          >
            <button
              onClick={() => setShowImage(!showImage)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                fontFamily: "var(--font-space-mono), monospace",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--text-secondary)",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  transition: "transform 150ms ease-out",
                  transform: showImage ? "rotate(90deg)" : "rotate(0deg)",
                  fontSize: "10px",
                }}
              >
                ▶
              </span>
              IMAGE PROPOSAL
            </button>
            {showImage && (
              <div
                style={{
                  marginTop: "10px",
                  padding: "12px",
                  backgroundColor: "var(--surface-raised)",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                    fontSize: "13px",
                    lineHeight: 1.6,
                    color: "var(--text-primary)",
                    margin: 0,
                  }}
                >
                  {item.imageProposal}
                </p>
                <div style={{ marginTop: "8px", display: "flex", justifyContent: "flex-end" }}>
                  <CopyButton text={item.imageProposal} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Card footer */}
      <div
        style={{
          padding: "8px 16px",
          borderTop: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "var(--surface-raised)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-space-mono), monospace",
            fontSize: "10px",
            letterSpacing: "0.04em",
            color: "var(--text-disabled)",
          }}
        >
          {item.id}
        </span>
        <CopyButton text={currentText.text} />
      </div>
    </div>
  );
}
