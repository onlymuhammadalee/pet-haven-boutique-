import { useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "../context/ToastContext.jsx";

export default function ProductCard({ product }) {
  const [wished, setWished] = useState(false);
  const { push } = useToast();

  const toggleWish = () => {
    setWished((w) => !w);
    push(wished ? "Removed from wishlist" : `Saved ${product.name}`);
  };

  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="card card-lift group overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-forest px-3 py-1 text-xs font-medium text-cream">
            {product.tag}
          </span>
        )}
        <button
          onClick={toggleWish}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full glass text-forest hover:text-amber transition"
        >
          <i className={`bi ${wished ? "bi-heart-fill text-amber" : "bi-heart"}`} />
        </button>
      </div>
      <div className="p-5">
        <p className="text-xs uppercase tracking-wide text-forest/50 dark:text-cream/40">{product.category}</p>
        <h3 className="mt-1 font-display text-lg text-forest dark:text-cream">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-ink/60 dark:text-cream/60">{product.desc}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-xl text-amber-deep">€{product.price.toFixed(2)}</span>
          <span className="flex items-center gap-1 text-sm text-forest/70 dark:text-cream/60">
            <i className="bi bi-star-fill text-amber" /> {product.rating}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
