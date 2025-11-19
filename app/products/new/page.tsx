// app/products/new/page.tsx
import ProductForm from "@/components/ProductForm";

export default function NewProductPage() {
  return (
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold mb-4">Add product</h1>
        <ProductForm />
      </div>
  );
}
