import type { Request, Response } from "express";
import { getAllProducts } from "../models/productModel.ts";

export async function listProducts(req: Request, res: Response) {
  const products = await getAllProducts();
  res.json(products);
}