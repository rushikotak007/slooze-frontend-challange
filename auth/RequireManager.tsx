"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/auth/useAuth";
import AccessDenied from "@/components/AccessDenied";

export default function RequireManager({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  // Redirect unauthenticated users
  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  // ⏳ Still loading auth state → avoid flicker
  if (loading) return null;

  // ❌ Not logged in → allow redirect to happen
  if (!user) return null;

  // ❌ Logged in but not a manager → show access denied page
  if (user.role !== "MANAGER") {
    return <AccessDenied />;
  }

  // ✅ Authorized
  return <>{children}</>;
}
