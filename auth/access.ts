// auth/access.ts
import type { Role } from "./useAuth";

// Access rule structure
export interface AccessRule {
  auth: boolean; // requires login?
  roles?: Role[]; // allowed roles
}

// Role-based route map (edit freely)
export const routeAccess: Record<string, AccessRule> = {
  "/": { auth: false },

  // Products (both roles allowed)
  "/products": { auth: true },
  "/products/new": { auth: true },
  "/products/[id]": { auth: true },

  // Manager-only dashboard
  "/dashboard": { auth: true, roles: ["MANAGER"] },

  // Public
  "/login": { auth: false },
};

// Normalize dynamic paths (e.g. /products/123 → /products/[id])
export function normalize(path: string): keyof typeof routeAccess {
  // Remove `/protected` group prefix
  if (path.startsWith("/protected/")) {
    path = path.replace("/protected", "");
  }

  // Remove query params
  path = path.split("?")[0];

  // Remove trailing slash
  if (path !== "/" && path.endsWith("/")) {
    path = path.slice(0, -1);
  }

  // Dynamic product detail page
  if (/^\/products\/[^/]+$/.test(path)) {
    return "/products/[id]";
  }

  return path as keyof typeof routeAccess;
}



export function canAccess(path: string, role: Role | null): boolean {
  const rule = routeAccess[normalize(path)];

  // Public route
  if (!rule || !rule.auth) return true;

  // Must be logged in
  if (!role) return false;

  // No role restriction
  if (!rule.roles) return true;

  // Role check
  return rule.roles.includes(role);
}
