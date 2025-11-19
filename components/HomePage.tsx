"use client";

import { useAuth } from "@/auth/useAuth";
import Link from "next/link";

const HomePage = () => {
  const authContext = useAuth();
  const user = authContext.user;

  return (
    <div className="py-12">
      <div className="card max-w-3xl mx-auto text-center">
        <h1 className="text-3xl font-semibold mb-2">Commodities Management</h1>
        <p className="text-slate-500 mb-6">
          Demo app: Auth, Dashboard, Products, Add/Edit
        </p>

        <div className="flex gap-3 justify-center">
          {!user ? (
            <Link
              className="px-4 py-2 rounded bg-slate-900 text-white"
              href="/login"
            >
              Sign in First
            </Link>
          ) : (
            <>
              <Link
                className="px-4 py-2 rounded border"
                href="/products"
              >
                Products
              </Link>
              <Link
                className="px-4 py-2 rounded border"
                href="/dashboard"
              >
                Dashboard
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
