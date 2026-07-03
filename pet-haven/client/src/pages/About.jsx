import Seo from "../components/Seo.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";

const values = [
  { icon: "bi-hand-thumbs-up", title: "Honesty", text: "We recommend what's right, even when it's the cheaper option." },
  { icon: "bi-globe-europe-africa", title: "Local first", text: "We favour European makers and short, transparent supply chains." },
  { icon: "bi-heart", title: "Animal-led", text: "Comfort and health come before trends or margins." },
];

const team = [
  { name: "Marijke Bakker", role: "Founder & buyer", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=70" },
  { name: "Tomas Novák", role: "Nutrition advisor", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=70" },
  { name: "Aisha Rahman", role: "Grooming lead", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=70" },
];

export default function About() {
  return (
    <PageTransition>
      <Seo title="Our story" description="How a small Amsterdam boutique came to be, and the people and values behind it." path="/about" />
      <section className="mx-auto max-w-4xl px-6 py-10">
        <Reveal>
          <p className="text-amber-deep font-medium">Since 2014</p>
          <h1 className="mt-2 font-display text-5xl text-forest dark:text-cream">A shop built the slow way</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/75 dark:text-cream/75">
            Pet Haven began when Marijke couldn't find a single shop in Amsterdam that treated pet food the way a good grocer treats produce — with knowledge, care, and a willingness to say "not that one." So she opened one. A decade on, we're still on the Prinsengracht, still choosing every product by hand.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <div className="card card-lift h-full p-8">
                <i className={`bi ${v.icon} text-3xl text-amber-deep`} />
                <h3 className="mt-4 font-display text-xl text-forest dark:text-cream">{v.title}</h3>
                <p className="mt-2 text-ink/65 dark:text-cream/65">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal><h2 className="text-center font-display text-4xl text-forest dark:text-cream">The people behind the counter</h2></Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1}>
              <figure className="text-center">
                <img src={m.img} alt={m.name} loading="lazy" className="mx-auto h-40 w-40 rounded-full object-cover shadow-soft" />
                <figcaption className="mt-4">
                  <p className="font-display text-lg text-forest dark:text-cream">{m.name}</p>
                  <p className="text-sm text-ink/60 dark:text-cream/60">{m.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
