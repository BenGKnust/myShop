import type { ResultSetHeader } from "mysql2";
import { db } from "../db.ts";

export interface OrderItem {
  productId: number;
  quantity: number;
}

export async function saveOrder(customerName: string, items: OrderItem[]): Promise<number> {
  const [result] = await db.execute<ResultSetHeader>(
    "INSERT INTO orders (customer_name) VALUES (?)",
    [customerName]
  );
  const orderId = result.insertId;

  for (const item of items) {
    await db.execute(
      `INSERT INTO order_items (order_id, product_id, quantity, price)
       SELECT ?, id, ?, price FROM products WHERE id = ?`,
      [orderId, item.quantity, item.productId]
    );
  }

  return orderId;
}