"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "./useAuth";
import { canAccess } from "./access";
import AccessDenied from "@/components/AccessDenied";

export default function RequireRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    if (loading) return;

    const role = user?.role ?? null;
    const allowed = canAccess(pathname, role);

    if (!allowed) {
      if (!user) {
        router.replace("/login");
      } else {
        setDenied(true);
      }
    } else {
      setDenied(false);
    }
  }, [loading, pathname, user, router]);

  if (loading) return null;
  if (denied) return <AccessDenied />;

  return <>{children}</>;
}
