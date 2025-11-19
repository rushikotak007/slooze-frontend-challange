// app/products/page.tsx
"use client";

import { useProducts, deleteProduct } from "@/hooks/useProducts";
import type { Product } from "@/schemas/product";

import Card from "@/components/ui/card";
import { Table, THead, TBody } from "@/components/ui/table";
import Skeleton from "@/components/Skeleton";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function ProductsPage() {
  const router = useRouter();
  const { products, isLoading, isError, reload } = useProducts();

  async function handleDelete(id: string) {
    const confirmed = window.confirm("Are you sure you want to delete this product?");
    if (!confirmed) return;

    try {
      await deleteProduct(id);
      toast.success("Product deleted");
      await reload(); // fetch updated list
    } catch (err) {
      const message = err instanceof Error ? err.message : "Delete failed";
      toast.error(message);
    }
  }

  // Loading state
  if (isLoading) {
    return (
      <Card>
        <Skeleton />
        <Skeleton />
      </Card>
    );
  }

  // Error state
  if (isError) {
    return (
      <Card>
        <div className="text-red-500">Failed to load products</div>
      </Card>
    );
  }

  // UI
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Products</h1>

        <button
          onClick={() => router.push("/products/new")}
          className="px-3 py-2 rounded bg-slate-900 text-white transition hover:bg-slate-800"
        >
          Add Product
        </button>
      </div>

      {/* Product Table */}
      <Card>
        <Table>
          <THead>
            <tr>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">SKU</th>
              <th className="p-2 text-right">Qty</th>
              <th className="p-2 text-right">Price</th>
              <th className="p-2 text-center">Actions</th>
            </tr>
          </THead>

          <TBody>
            {products.map((product: Product) => (
              <tr key={product.id}>
                <td className="p-2">{product.name}</td>

                <td className="p-2 text-slate-500">
                  {product.sku ?? "-"}
                </td>

                <td className="p-2 text-right">{product.quantity}</td>

                <td className="p-2 text-right">
                  ₹{product.price.toFixed(2)}
                </td>

                <td className="p-2 text-center space-x-3">
                  <button
                    onClick={() => router.push(`/products/${product.id}`)}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(product.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </TBody>
        </Table>
      </Card>
    </div>
  );
}
