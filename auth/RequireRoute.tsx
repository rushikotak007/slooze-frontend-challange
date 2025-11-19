// auth/RequireRoute.tsx
"use client";
import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "./useAuth";
import { canAccess } from "./access";

export default function RequireRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return; // ❤️ WAIT until AuthProvider finishes loading

    // Not allowed → redirect
    if (!canAccess(pathname, user?.role ?? null)) {
      if (!user) {
        router.replace("/login");
      } else {
        router.replace("/");
      }
    }
  }, [loading, pathname, user, router]);

  // Prevent flickering
  if (loading) return null;

  return <>{children}</>;
}
