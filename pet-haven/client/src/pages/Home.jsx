import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Seo from "../components/Seo.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";
import Counter from "../components/Counter.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { ProductSkeleton } from "../components/Skeleton.jsx";
import Newsletter from "../components/Newsletter.jsx";
import { useApi } from "../hooks/useApi.js";
import { stats, whyUs, categories, faqs } from "../data/content.js";

export default function Home() {
  const { data: products, loading } = useApi("/products");
  const { data: testimonials } = useApi("/testimonials");
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <PageTransition>
      <Seo title="Considered goods for well-loved animals" description="A European pet boutique in Amsterdam — thoughtfully sourced food, beds, and accessories with real nutrition advice." path="/" />

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-10 py-10 lg:grid-cols-2 lg:py-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-amber/10 px-4 py-1.5 text-sm font-medium text-amber-deep"
            >
              <i className="bi bi-geo-alt" /> Prinsengracht, Amsterdam
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="mt-5 font-display text-5xl leading-[1.05] text-forest dark:text-cream sm:text-6xl"
            >
              Considered goods for<br />
              <span className="italic text-amber-deep">well-loved</span> animals
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="mt-6 max-w-md text-lg text-ink/70 dark:text-cream/70"
            >
              A small boutique for people who choose carefully. Food, beds, and accessories we'd give our own pets — with advice you can actually ask for.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link to="/products" className="btn btn-primary">Explore the shop <i className="bi bi-arrow-right" /></Link>
              <Link to="/services" className="btn btn-ghost">Our services</Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-xl2 shadow-lift">
              <img
                src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=900&q=75"
                alt="A calm dog resting in a bright boutique interior"
                className="h-[460px] w-full object-cover"
              />
            </div>
            <div className="glass absolute -bottom-6 -left-6 flex items-center gap-3 rounded-2xl px-5 py-4 shadow-soft">
              <span className="flex text-amber"><i className="bi bi-star-fill" /><i className="bi bi-star-fill" /><i className="bi bi-star-fill" /><i className="bi bi-star-fill" /><i className="bi bi-star-fill" /></span>
              <div className="text-sm">
                <p className="font-semibold text-forest dark:text-cream">4.9 / 5</p>
                <p className="text-ink/60 dark:text-cream/60">Google reviews</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto mt-8 max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-6 rounded-xl2 bg-white/60 p-8 dark:bg-forest-soft/30 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <Counter value={s.value} suffix={s.suffix} />
              <p className="mt-1 text-sm text-ink/60 dark:text-cream/60">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto mt-24 max-w-7xl px-6">
        <Reveal><h2 className="text-center font-display text-4xl text-forest dark:text-cream">Why families choose us</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {whyUs.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.1}>
              <div className="card card-lift h-full p-8">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-amber/10 text-2xl text-amber-deep">
                  <i className={`bi ${w.icon}`} />
                </span>
                <h3 className="mt-5 font-display text-xl text-forest dark:text-cream">{w.title}</h3>
                <p className="mt-2 text-ink/65 dark:text-cream/65">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto mt-24 max-w-7xl px-6">
        <div className="flex items-end justify-between">
          <Reveal><h2 className="font-display text-4xl text-forest dark:text-cream">This month's picks</h2></Reveal>
          <Link to="/products" className="hidden text-amber-deep hover:underline sm:block">View all →</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <ProductSkeleton key={i} />)
            : products?.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 0.08}><ProductCard product={p} /></Reveal>
              ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto mt-24 max-w-7xl px-6">
        <Reveal><h2 className="text-center font-display text-4xl text-forest dark:text-cream">Shop by companion</h2></Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08}>
              <Link to="/products" className="group relative block overflow-hidden rounded-xl2 shadow-soft">
                <img src={c.image} alt={c.name} loading="lazy" className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 to-transparent" />
                <div className="absolute bottom-5 left-5 text-cream">
                  <i className={`bi ${c.icon} text-xl`} />
                  <p className="mt-1 font-display text-2xl">{c.name}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto mt-24 max-w-7xl px-6">
        <Reveal><h2 className="text-center font-display text-4xl text-forest dark:text-cream">Kind words</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials?.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.1}>
              <figure className="card h-full p-8">
                <span className="flex text-amber">{Array.from({ length: t.rating }).map((_, k) => <i key={k} className="bi bi-star-fill" />)}</span>
                <blockquote className="mt-4 text-lg leading-relaxed text-ink/80 dark:text-cream/80">"{t.text}"</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold text-forest dark:text-cream">{t.name}</span>
                  <span className="text-ink/50 dark:text-cream/50"> · {t.city}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-24 max-w-3xl px-6">
        <Reveal><h2 className="text-center font-display text-4xl text-forest dark:text-cream">Good to know</h2></Reveal>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="card overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                aria-expanded={openFaq === i}
                className="flex w-full items-center justify-between p-6 text-left font-medium text-forest dark:text-cream"
              >
                {f.q}
                <i className={`bi bi-chevron-down transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              <motion.div
                initial={false}
                animate={{ height: openFaq === i ? "auto" : 0, opacity: openFaq === i ? 1 : 0 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-6 text-ink/65 dark:text-cream/65">{f.a}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto mt-24 max-w-5xl px-6">
        <Reveal><Newsletter /></Reveal>
      </section>
    </PageTransition>
  );
}
