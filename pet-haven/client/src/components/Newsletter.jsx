import { useForm } from "react-hook-form";
import { api } from "../hooks/useApi.js";
import { useToast } from "../context/ToastContext.jsx";

export default function Newsletter() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const { push } = useToast();

  const onSubmit = async ({ email }) => {
    try {
      const { data } = await api.post("/newsletter", { email });
      push(data.message);
      reset();
    } catch (err) {
      push(err.response?.data?.errors?.email || "Something went wrong", "error");
    }
  };

  return (
    <div className="relative overflow-hidden rounded-xl2 bg-forest px-6 py-14 text-center text-cream sm:px-16">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-amber/20 blur-3xl" />
      <h2 className="font-display text-3xl sm:text-4xl">Notes from the boutique</h2>
      <p className="mx-auto mt-3 max-w-md text-cream/70">
        Seasonal picks, care guides, and the occasional very good dog. No noise.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row" noValidate>
        <div className="flex-1 text-left">
          <input
            type="email"
            placeholder="you@example.com"
            aria-label="Email address"
            {...register("email", { required: "Email is required" })}
            className="w-full rounded-full bg-cream/10 px-5 py-3 text-cream placeholder-cream/50 outline-none ring-1 ring-cream/20 focus:ring-amber"
          />
          {errors.email && <p className="mt-1 pl-4 text-xs text-amber-warm">{errors.email.message}</p>}
        </div>
        <button type="submit" disabled={isSubmitting} className="btn btn-primary disabled:opacity-60">
          {isSubmitting ? <i className="bi bi-arrow-repeat animate-spin" /> : "Subscribe"}
        </button>
      </form>
    </div>
  );
}
