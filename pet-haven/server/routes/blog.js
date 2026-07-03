import { Router } from "express";
import { blog } from "../data/seed.js";
const router = Router();
router.get("/", (req, res) => {
  const { q, category } = req.query;
  let list = [...blog];
  if (category && category !== "All") list = list.filter((b) => b.category === category);
  if (q) list = list.filter((b) => b.title.toLowerCase().includes(q.toLowerCase()));
  res.json(list);
});
router.get("/:slug", (req, res) => {
  const post = blog.find((b) => b.slug === req.params.slug);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});
export default router;
