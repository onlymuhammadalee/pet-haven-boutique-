import { useState } from "react";
import Seo from "../components/Seo.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";
import { useApi } from "../hooks/useApi.js";

export default function Blog() {
  const { data: posts, loading } = useApi("/blog");
  const [q, setQ] = useState("");
  const filtered = (posts || []).filter((p) => p.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <PageTransition>
      <Seo title="The Journal" description="Care guides, nutrition notes, and thoughts from the Pet Haven team." path="/blog" />
      <section className="mx-auto max-w-7xl px-6 py-10">
        <Reveal>
          <h1 className="font-display text-5xl text-forest dark:text-cream">The Journal</h1>
          <p className="mt-4 max-w-xl text-lg text-ink/70 dark:text-cream/70">Care guides and honest notes — no filler, no affiliate spam.</p>
        </Reveal>

        <div className="relative mt-8 w-full max-w-sm">
          <i className="bi bi-search absolute left-4 top-1/2 -translate-y-1/2 text-forest/40" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles"
            aria-label="Search articles"
            className="w-full rounded-full border border-forest/15 bg-white py-3 pl-11 pr-4 outline-none focus:border-amber dark:border-cream/20 dark:bg-forest-soft/30 dark:text-cream"
          />
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <div key={i} className="card h-96 animate-pulse bg-forest/5" />)
            : filtered.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.1}>
                  <article className="card card-lift group h-full overflow-hidden">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img src={p.cover} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs">
                        <span className="rounded-full bg-amber/10 px-3 py-1 font-medium text-amber-deep">{p.category}</span>
                        <span className="text-ink/50 dark:text-cream/50"><i className="bi bi-clock" /> {p.readingMinutes} min read</span>
                      </div>
                      <h2 className="mt-3 font-display text-xl text-forest dark:text-cream">{p.title}</h2>
                      <p className="mt-2 text-ink/65 dark:text-cream/65">{p.excerpt}</p>
                      <a href="#" className="mt-4 inline-flex items-center gap-1 text-amber-deep hover:gap-2 transition-all">Read more <i className="bi bi-arrow-right" /></a>
                    </div>
                  </article>
                </Reveal>
              ))}
        </div>
      </section>
    </PageTransition>
  );
}
