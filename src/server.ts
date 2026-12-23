import express from "express";
import { listProducts } from "./controllers/productController.ts";
import { createOrder } from "./controllers/orderController.ts";

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/api/products", listProducts);
app.post("/api/orders", createOrder);

app.listen(3000, (error) => {
  if (error) throw error;
  console.log("Shop is running: http://localhost:3000");
});