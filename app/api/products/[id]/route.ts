// app/api/products/[id]/route.ts
import { NextResponse } from "next/server";
import { products } from "@/lib/db";
import { productCreateSchema } from "@/schemas/product";

export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const found = products.find(p => p.id === id);
  if (!found) return NextResponse.json({ message: "not found" }, { status: 404 });
  return NextResponse.json(found);
}

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) return NextResponse.json({ message: "not found" }, { status: 404 });

  try {
    const raw = await req.json();
    const parsed = productCreateSchema.safeParse(raw);
    if (!parsed.success) return NextResponse.json({ message: "invalid input", errors: parsed.error.flatten() }, { status: 400 });
    products[idx] = { ...products[idx], ...parsed.data, updatedAt: Date.now() };
    return NextResponse.json(products[idx]);
  } catch {
    return NextResponse.json({ message: "server error" }, { status: 500 });
  }
}

export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) return NextResponse.json({ message: "not found" }, { status: 404 });
  const [removed] = products.splice(idx, 1);
  return NextResponse.json(removed);
}
