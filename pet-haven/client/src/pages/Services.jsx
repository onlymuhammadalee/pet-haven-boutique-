import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";

const services = [
  { icon: "bi-clipboard2-pulse", title: "Pet nutrition advice", text: "Sit down with a qualified advisor to build a diet around your pet's age, breed, and needs." },
  { icon: "bi-scissors", title: "Grooming recommendations", text: "Personalised routines and the right tools for coat, skin, and claws." },
  { icon: "bi-chat-square-heart", title: "Product consultation", text: "Not sure what to buy? We'll walk the shop with you and narrow it down." },
  { icon: "bi-gift", title: "Gift cards", text: "Beautifully presented, redeemable in-store and online, never expiring." },
  { icon: "bi-bag-check", title: "Click & Collect", text: "Order online and collect the same day, wrapped and waiting." },
  { icon: "bi-award", title: "Loyalty programme", text: "Earn a point per euro; redeem for products, grooming, or advice sessions." },
];

export default function Services() {
  return (
    <PageTransition>
      <Seo title="Services" description="Nutrition advice, grooming guidance, consultations, gift cards, Click & Collect, and our loyalty programme." path="/services" />
      <section className="mx-auto max-w-7xl px-6 py-10">
        <Reveal>
          <h1 className="font-display text-5xl text-forest dark:text-cream">More than a shop</h1>
          <p className="mt-4 max-w-xl text-lg text-ink/70 dark:text-cream/70">The reason regulars keep coming back isn't the shelves — it's the help that comes with them.</p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <div className="card card-lift h-full p-8">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-amber/10 text-2xl text-amber-deep">
                  <i className={`bi ${s.icon}`} />
                </span>
                <h3 className="mt-5 font-display text-xl text-forest dark:text-cream">{s.title}</h3>
                <p className="mt-2 text-ink/65 dark:text-cream/65">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-16 rounded-xl2 bg-forest px-8 py-12 text-center text-cream">
            <h2 className="font-display text-3xl">Book a free 15-minute consultation</h2>
            <p className="mx-auto mt-3 max-w-md text-cream/70">No appointment needed for quick questions — or reserve a slot for something more involved.</p>
            <Link to="/contact" className="btn btn-primary mt-6">Get in touch</Link>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
