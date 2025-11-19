// components/ProductForm.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productCreateSchema, ProductCreateInput } from "@/schemas/product";
import Button from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { createProduct, updateProduct } from "@/hooks/useProducts";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import type { Product } from "@/schemas/product";

export default function ProductForm({
  id,
  defaultValues,
  onSubmit,
}: {
  id?: string;
  defaultValues?: Partial<Product>;
  onSubmit?: (values: ProductCreateInput) => Promise<void>;
}) {
  const router = useRouter();
  const form = useForm<ProductCreateInput>({
    resolver: zodResolver(productCreateSchema),
    defaultValues: defaultValues ?? { name: "", sku: "", description: "", quantity: 0, price: 0 },
  });

  const handle = async (values: ProductCreateInput) => {
    try {
      if (onSubmit) {
        await onSubmit(values);
      } else if (id) {
        await updateProduct(id, values);
        toast.success("Updated");
        router.push("/products");
      } else {
        await createProduct(values);
        toast.success("Created");
        router.push("/products");
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    }
  };

  return (
    <form onSubmit={form.handleSubmit(handle)} className="space-y-4">
      <div>
        <label className="text-sm block mb-1">Name</label>
        <Input {...form.register("name")} />
        {form.formState.errors.name && <p className="text-xs text-red-500">{form.formState.errors.name?.message}</p>}
      </div>

      <div>
        <label className="text-sm block mb-1">SKU</label>
        <Input {...form.register("sku")} />
      </div>

      <div>
        <label className="text-sm block mb-1">Description</label>
        <Textarea {...form.register("description")} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm block mb-1">Quantity</label>
          <Input type="number" {...form.register("quantity", { valueAsNumber: true })} />
        </div>

        <div>
          <label className="text-sm block mb-1">Price</label>
          <Input type="number" step="0.01" {...form.register("price", { valueAsNumber: true })} />
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="submit">{form.formState.isSubmitting ? "Saving..." : id ? "Update" : "Create"}</Button>
      </div>
    </form>
  );
}
