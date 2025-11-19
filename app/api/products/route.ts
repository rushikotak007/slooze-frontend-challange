// app/api/products/route.ts
import { NextResponse } from "next/server";
import { products } from "@/lib/db";
import { productCreateSchema } from "@/schemas/product";

export async function GET() {
  const list = [...products].sort((a, b) => b.createdAt - a.createdAt);
  return NextResponse.json(list);
}

export async function POST(req: Request) {
  try {
    const raw = await req.json();
    const parsed = productCreateSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ message: "invalid input", errors: parsed.error.flatten() }, { status: 400 });
    }

    const data = parsed.data;
    const id = String(Math.floor(Math.random() * 1e8));
    const p = {
      id,
      name: data.name,
      sku: data.sku ?? null,
      description: data.description ?? null,
      quantity: data.quantity,
      price: data.price,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    products.push(p);
    return NextResponse.json(p, { status: 201 });
  } catch {
    return NextResponse.json({ message: "server error" }, { status: 500 });
  }
}
