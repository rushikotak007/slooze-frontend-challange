"use client";

import { useState, useEffect, useCallback } from "react";
import type { Product, ProductCreateInput } from "@/schemas/product";

const STORAGE_KEY = "products_db";

/* -----------------------------------------------------
   Initial Demo Products (seed data)
----------------------------------------------------- */
const INITIAL_SEED: Product[] = [
  {
    id: "p1",
    name: "Wheat - Premium",
    sku: "WH-001",
    description: "High quality wheat sacks",
    quantity: 100,
    price: 45.5,
    createdAt: Date.now() - 86400 * 5 * 1000,
    updatedAt: Date.now() - 86400 * 5 * 1000,
  },
  {
    id: "p2",
    name: "Rice - Basmati",
    sku: "RC-002",
    description: "Aromatic basmati rice",
    quantity: 200,
    price: 65,
    createdAt: Date.now() - 86400 * 2 * 1000,
    updatedAt: Date.now() - 86400 * 2 * 1000,
  },
];

/* -----------------------------------------------------
   Helpers
----------------------------------------------------- */

function loadFromStorage(): Product[] {
  if (typeof window === "undefined") return [];

  const raw = localStorage.getItem(STORAGE_KEY);

  // If empty → seed DB
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SEED));
    return [...INITIAL_SEED];
  }

  try {
    return JSON.parse(raw) as Product[];
  } catch {
    return [...INITIAL_SEED];
  }
}

function saveToStorage(products: Product[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

/* -----------------------------------------------------
   useProducts (list)
----------------------------------------------------- */

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  const reload = useCallback(() => {
    setProducts(loadFromStorage());
  }, []);

  useEffect(() => {
  (async () => {
    await reload();
  })();
}, [reload]);


  return {
    products,
    isLoading: false,
    isError: false,
    reload,
  };
}

/* -----------------------------------------------------
   useProduct (single)
----------------------------------------------------- */

export function useProduct(id: string) {
  const [product, setProduct] = useState<Product | null>(null);

  const reload = useCallback(() => {
    const all = loadFromStorage();
    const found = all.find((p) => p.id === id) ?? null;
    setProduct(found);
  }, [id]);

  useEffect(() => {
  (async () => {
    await reload();
  })();
}, [reload]);

  return {
    product,
    isLoading: false,
    isError: false,
    reload,
  };
}

/* -----------------------------------------------------
   CRUD Mutations
----------------------------------------------------- */

export async function createProduct(input: ProductCreateInput): Promise<Product> {
  const all = loadFromStorage();

  const newProduct: Product = {
    id: "p_" + Date.now(),
    createdAt: Date.now(),
    updatedAt: Date.now(),
    ...input,
  };

  all.push(newProduct);
  saveToStorage(all);

  return newProduct;
}

export async function updateProduct(id: string, input: ProductCreateInput): Promise<Product> {
  const all = loadFromStorage();
  const idx = all.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error("Product not found");

  const updated: Product = {
    ...all[idx],
    ...input,
    updatedAt: Date.now(),
  };

  all[idx] = updated;
  saveToStorage(all);

  return updated;
}

export async function deleteProduct(id: string): Promise<void> {
  const all = loadFromStorage();
  const filtered = all.filter((p) => p.id !== id);
  saveToStorage(filtered);
}
