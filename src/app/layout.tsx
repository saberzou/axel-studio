import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Axel Studio",
  description: "Marketing content dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${spaceMono.variable}`}>
      <body
        className="min-h-screen antialiased"
        style={{
          backgroundColor: "var(--black)",
          color: "var(--text-primary)",
          fontFamily: "var(--font-space-grotesk), 'DM Sans', system-ui, sans-serif",
        }}
      >
        <nav
          className="px-6 py-4 flex items-center justify-between sticky top-0 z-50 backdrop-blur-sm"
          style={{
            backgroundColor: "rgba(245, 245, 245, 0.92)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div className="flex items-center gap-3">
            <span
              style={{
                fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                fontWeight: 500,
                fontSize: "15px",
                letterSpacing: "-0.01em",
                color: "var(--text-display)",
              }}
            >
              ✦ Axel Studio
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="/" className="nav-link">
              Projects
            </a>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
