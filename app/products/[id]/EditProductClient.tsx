"use client";

import { useProduct } from "@/hooks/useProducts";
import ProductForm from "@/components/ProductForm";
import Skeleton from "@/components/Skeleton";
import { useRouter } from "next/navigation";

export default function EditProductClient({ id }: { id: string }) {
  const router = useRouter();
  const { product, isLoading, isError } = useProduct(id);

  if (isLoading)
    return (
      <div className="card max-w-3xl">
        <Skeleton />
      </div>
    );

  if (isError || !product)
    return <div className="text-red-500">Failed to load</div>;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Edit product</h1>

        <button
          onClick={() => router.push("/products")}
          className="text-sm text-slate-500"
        >
          Back
        </button>
      </div>

      <ProductForm id={id} defaultValues={product} />
    </div>
  );
}
