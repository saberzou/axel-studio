"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      router.push("/");
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.error ?? "Invalid credentials");
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-[calc(100vh-57px)] flex items-center justify-center px-4"
      style={{ backgroundColor: "var(--black)" }}
    >
      <div className="w-full max-w-xs">
        {/* Mark */}
        <div className="mb-12">
          <span
            style={{
              display: "block",
              fontSize: "32px",
              color: "var(--accent)",
              lineHeight: 1,
              marginBottom: "20px",
            }}
          >
            ✦
          </span>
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
            Axel Studio
          </h1>
          <p
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: "11px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-secondary)",
              marginTop: "6px",
            }}
          >
            Sign in to continue
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <div>
            <label
              htmlFor="email"
              className="label-mono"
              style={{ display: "block", marginBottom: "10px" }}
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="input-underline"
              placeholder="you@studio.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="label-mono"
              style={{ display: "block", marginBottom: "10px" }}
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="input-underline"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p
              style={{
                fontFamily: "var(--font-space-mono), monospace",
                fontSize: "11px",
                letterSpacing: "0.04em",
                color: "var(--accent)",
                margin: 0,
              }}
            >
              [ERROR] {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ marginTop: "4px" }}
          >
            {loading ? "[SIGNING IN...]" : "SIGN IN"}
          </button>
        </form>
      </div>
    </div>
  );
}
