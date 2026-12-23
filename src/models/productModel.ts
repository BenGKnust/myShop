import type { RowDataPacket } from "mysql2";
import { db } from "../db.ts";

export interface Product extends RowDataPacket {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export async function getAllProducts(): Promise<Product[]> {
  const [rows] = await db.query<Product[]>("SELECT * FROM products");
  return rows;
}