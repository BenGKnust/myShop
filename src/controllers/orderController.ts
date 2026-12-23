import type { Request, Response } from "express";
import { saveOrder } from "../models/orderModel.ts";

export async function createOrder(req: Request, res: Response) {
  const { customerName, items } = req.body;

  if (!customerName || !Array.isArray(items) || items.length === 0) {
    res.status(400).json({ error: "Please enter a name and add at least one product." });
    return;
  }

  const orderId = await saveOrder(customerName, items);
  res.status(201).json({ orderId });
}