import express from "express";
import cors from "cors";

import products from "./routes/products.js";
import contact from "./routes/contact.js";
import newsletter from "./routes/newsletter.js";
import testimonials from "./routes/testimonials.js";
import blog from "./routes/blog.js";
import { errorHandler, notFound } from "./middleware/errors.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "*" }));
app.use(express.json());

// Simple request log
app.use((req, _res, next) => {
  console.log(`${new Date().toISOString()}  ${req.method} ${req.url}`);
  next();
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api/products", products);
app.use("/api/contact", contact);
app.use("/api/newsletter", newsletter);
app.use("/api/testimonials", testimonials);
app.use("/api/blog", blog);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
