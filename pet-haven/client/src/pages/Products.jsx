import { useEffect, useMemo, useState } from "react";
import Seo from "../components/Seo.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { ProductSkeleton } from "../components/Skeleton.jsx";
import { api } from "../hooks/useApi.js";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    api.get("/products/categories").then((r) => setCategories(["All", ...r.data]));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { category, sort, q };
    api.get("/products", { params }).then((r) => setProducts(r.data)).finally(() => setLoading(false));
  }, [category, sort, q]);

  const count = useMemo(() => products.length, [products]);

  return (
    <PageTransition>
      <Seo title="Shop" description="Browse thoughtfully sourced food, beds, toys, and accessories for dogs, cats, birds, and small pets." path="/products" />
      <section className="mx-auto max-w-7xl px-6 py-10">
        <Reveal>
          <h1 className="font-display text-5xl text-forest dark:text-cream">The shop</h1>
          <p className="mt-4 max-w-xl text-lg text-ink/70 dark:text-cream/70">Everything here is chosen by hand. {count} items.</p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <i className="bi bi-search absolute left-4 top-1/2 -translate-y-1/2 text-forest/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="w-full rounded-full border border-forest/15 bg-white py-3 pl-11 pr-4 outline-none focus:border-amber dark:border-cream/20 dark:bg-forest-soft/30 dark:text-cream"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
            className="rounded-full border border-forest/15 bg-white px-4 py-3 outline-none focus:border-amber dark:border-cream/20 dark:bg-forest-soft/30 dark:text-cream"
          >
            <option value="">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                category === c ? "bg-forest text-cream" : "bg-white text-forest hover:bg-amber/10 dark:bg-forest-soft/30 dark:text-cream"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <ProductSkeleton key={i} />)
            : products.length
            ? products.map((p, i) => <Reveal key={p.id} delay={(i % 3) * 0.06}><ProductCard product={p} /></Reveal>)
            : <p className="col-span-full py-16 text-center text-ink/60 dark:text-cream/60">No products match that search — try clearing the filters.</p>}
        </div>
      </section>
    </PageTransition>
  );
}
