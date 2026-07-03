import { Link } from "react-router-dom";

const cols = [
  { title: "Shop", items: ["Dogs", "Cats", "Birds", "Small pets", "Gift cards"] },
  { title: "Boutique", items: ["Our story", "Journal", "Services", "Careers", "Stockists"] },
  { title: "Support", items: ["Contact", "Click & Collect", "Shipping", "Returns", "FAQ"] },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-forest-deep text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Link to="/" className="flex items-center gap-2 font-display text-2xl text-cream">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-amber text-forest-deep">
              <i className="bi bi-flower1" />
            </span>
            Pet Haven
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
            A small Amsterdam boutique for people who choose carefully for the animals they love.
          </p>
          <div className="mt-6 flex gap-3">
            {["instagram", "facebook", "tiktok"].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 hover:border-amber hover:text-amber transition"
              >
                <i className={`bi bi-${s}`} />
              </a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="font-display text-lg text-cream">{c.title}</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {c.items.map((i) => (
                <li key={i}>
                  <a href="#" className="text-cream/60 hover:text-amber transition">{i}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Pet Haven Boutique · Prinsengracht, Amsterdam</p>
          <p>Made with care in the Netherlands</p>
        </div>
      </div>
    </footer>
  );
}
