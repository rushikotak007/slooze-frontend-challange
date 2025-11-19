// app/dashboard/page.tsx
"use client";

import { useProducts } from "@/hooks/useProducts";
import Card from "@/components/ui/card";
import Skeleton from "@/components/Skeleton";

export default function DashboardPage() {
  const { products, isLoading, isError } = useProducts();

  if (isLoading) {
    return (
      <div className="grid grid-cols-3 gap-4">
        <Card><Skeleton className="h-8 w-32" /></Card>
        <Card><Skeleton className="h-8 w-32" /></Card>
        <Card><Skeleton className="h-8 w-32" /></Card>
      </div>
    );
  }

  if (isError)
    return <div className="text-red-500">Failed to load dashboard</div>;

  const total = products.length;
  const quantity = products.reduce((sum, p) => sum + p.quantity, 0);
  const avgPrice = products.length
    ? (products.reduce((sum, p) => sum + p.price, 0) / products.length).toFixed(
        2
      )
    : "0.00";

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <Card>
          <p className="text-sm text-slate-500">Total products</p>
          <p className="text-2xl font-bold">{total}</p>
        </Card>

        <Card>
          <p className="text-sm text-slate-500">Total quantity</p>
          <p className="text-2xl font-bold">{quantity}</p>
        </Card>

        <Card>
          <p className="text-sm text-slate-500">Average price</p>
          <p className="text-2xl font-bold">₹{avgPrice}</p>
        </Card>
      </div>

      <Card>
        <h2 className="font-semibold mb-2">Recent products</h2>

        <div className="space-y-2">
          {products.slice(0, 6).map((p) => (
            <div key={p.id} className="flex items-center justify-between">
              <div>
                <div className="font-medium">{p.name}</div>
                <div className="text-xs text-slate-500">{p.sku}</div>
              </div>
              <div className="text-sm">{p.quantity}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
