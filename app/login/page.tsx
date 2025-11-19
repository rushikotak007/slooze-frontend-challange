// app/login/page.tsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/auth/useAuth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res
          .json()
          .catch(() => ({ message: "Login failed" }));
        throw new Error(data.message ?? "Login failed");
      }
      const user = await res.json();
      login(user);
      router.replace("/");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Login error";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="card w-full max-w-md">
        <h1 className="text-2xl font-semibold mb-4">Sign in</h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div>
            <label className="text-sm block mb-1">Email</label>
            <input
              className="w-full px-3 py-2 rounded border bg-transparent"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
            />
          </div>

          <div>
            <label className="text-sm block mb-1">Password</label>
            <input
              className="w-full px-3 py-2 rounded border bg-transparent"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
            />
          </div>

          {error && <div className="text-red-500 text-sm">{error}</div>}

          <div className="flex items-center justify-between">
            <button
              className="px-4 py-2 rounded bg-slate-900 text-white"
              disabled={loading}
            >
              {loading ? "Signing..." : "Sign in"}
            </button>
            <div className="text-xs text-slate-500 text-right">
              Demo: manager@slooze.xyz | keeper@slooze.xyz
              <br />
              Password: 123
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
