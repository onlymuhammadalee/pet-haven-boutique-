import { Router } from "express";
import { testimonials } from "../data/seed.js";
const router = Router();
router.get("/", (_req, res) => res.json(testimonials));
export default router;
