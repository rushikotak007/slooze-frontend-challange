"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/auth/useAuth";

export default function RequireManager({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.replace("/login");
    else if (user.role !== "MANAGER") router.replace("/");
  }, [user, router]);

  if (!user || user.role !== "MANAGER") return null;
  return <>{children}</>;
}
