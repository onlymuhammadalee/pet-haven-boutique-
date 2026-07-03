import { Router } from "express";
import { products } from "../data/seed.js";

const router = Router();

router.get("/", (req, res) => {
  let list = [...products];
  const { category, q, sort } = req.query;
  if (category && category !== "All") list = list.filter((p) => p.category === category);
  if (q) list = list.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
  res.json(list);
});

router.get("/categories", (_req, res) => {
  res.json([...new Set(products.map((p) => p.category))]);
});

router.get("/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

export default router;
