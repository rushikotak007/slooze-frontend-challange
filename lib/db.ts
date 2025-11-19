// lib/db.ts
export type Role = "MANAGER" | "STORE_KEEPER";

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
};

export type Product = {
  id: string;
  name: string;
  sku?: string | null;
  description?: string | null;
  quantity: number;
  price: number;
  createdAt: number;
  updatedAt: number;
};

export const users: DemoUser[] = [
  { id: "u1", name: "Manager", email: "manager@slooze.xyz", password: "123", role: "MANAGER" },
  { id: "u2", name: "Keeper", email: "keeper@slooze.xyz", password: "123", role: "STORE_KEEPER" },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Wheat - Premium",
    sku: "WH-001",
    description: "High quality wheat sacks",
    quantity: 100,
    price: 45.5,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 5,
    updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 5,
  },
  {
    id: "p2",
    name: "Rice - Basmati",
    sku: "RC-002",
    description: "Aromatic basmati rice",
    quantity: 200,
    price: 65.0,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
    updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
  },
];
