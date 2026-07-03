import { useForm } from "react-hook-form";
import Seo from "../components/Seo.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";
import { api } from "../hooks/useApi.js";
import { useToast } from "../context/ToastContext.jsx";

const field = "w-full rounded-2xl border border-forest/15 bg-white px-4 py-3 outline-none focus:border-amber dark:border-cream/20 dark:bg-forest-soft/30 dark:text-cream";

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm();
  const { push } = useToast();

  const onSubmit = async (values) => {
    try {
      const { data } = await api.post("/contact", values);
      push(data.message);
      reset();
    } catch (err) {
      const fieldErrors = err.response?.data?.errors;
      push(fieldErrors ? "Please check the form and try again." : "Couldn't send — try again shortly.", "error");
    }
  };

  return (
    <PageTransition>
      <Seo title="Visit us" description="Find Pet Haven Boutique on the Prinsengracht in Amsterdam. Opening hours, contact details, and a message form." path="/contact" />
      <section className="mx-auto max-w-7xl px-6 py-10">
        <Reveal>
          <h1 className="font-display text-5xl text-forest dark:text-cream">Come say hello</h1>
          <p className="mt-4 max-w-xl text-lg text-ink/70 dark:text-cream/70">
            Questions about a product, your pet's diet, or a collection order? Send a note or drop by the counter.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* Info + map */}
          <Reveal>
            <div className="space-y-6">
              {[
                { icon: "bi-geo-alt", label: "Prinsengracht 214, 1016 HD Amsterdam" },
                { icon: "bi-clock", label: "Mon–Sat 09:00–18:00 · Sun 11:00–17:00" },
                { icon: "bi-telephone", label: "+31 20 000 0000" },
                { icon: "bi-envelope", label: "hello@pethaven.example" },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-amber/10 text-amber-deep">
                    <i className={`bi ${row.icon}`} />
                  </span>
                  <span className="text-ink/80 dark:text-cream/80">{row.label}</span>
                </div>
              ))}
              <div className="overflow-hidden rounded-xl2 shadow-soft">
                <iframe
                  title="Pet Haven Boutique location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=4.88%2C52.36%2C4.90%2C52.37&layer=mapnik"
                  className="h-64 w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit(onSubmit)} className="card p-8" noValidate>
              <div className="grid gap-5">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-forest dark:text-cream">Name</label>
                  <input id="name" className={field} {...register("name", { required: "Please tell us your name", minLength: { value: 2, message: "Too short" } })} />
                  {errors.name && <p className="mt-1 text-xs text-amber-deep">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-forest dark:text-cream">Email</label>
                  <input id="email" type="email" className={field} {...register("email", { required: "We need an email to reply", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" } })} />
                  {errors.email && <p className="mt-1 text-xs text-amber-deep">{errors.email.message}</p>}
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-forest dark:text-cream">Message</label>
                  <textarea id="message" rows="5" className={field} {...register("message", { required: "What can we help with?", minLength: { value: 10, message: "A little more detail, please" } })} />
                  {errors.message && <p className="mt-1 text-xs text-amber-deep">{errors.message.message}</p>}
                </div>
                <button type="submit" disabled={isSubmitting} className="btn btn-primary disabled:opacity-60">
                  {isSubmitting ? <><i className="bi bi-arrow-repeat animate-spin" /> Sending…</> : <>Send message <i className="bi bi-send" /></>}
                </button>
                {isSubmitSuccessful && (
                  <p className="flex items-center gap-2 text-sm text-forest dark:text-cream">
                    <i className="bi bi-check-circle-fill text-amber" /> Thanks — we'll reply within one business day.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
