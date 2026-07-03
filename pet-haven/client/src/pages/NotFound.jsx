import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import PageTransition from "../components/PageTransition.jsx";

export default function NotFound() {
  return (
    <PageTransition>
      <Seo title="Page not found" description="This page has wandered off." path="/404" />
      <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
        <i className="bi bi-compass text-6xl text-amber" />
        <h1 className="mt-6 font-display text-6xl text-forest dark:text-cream">404</h1>
        <p className="mt-3 text-lg text-ink/70 dark:text-cream/70">
          This page went for a walk and hasn't come back. Let's get you home.
        </p>
        <Link to="/" className="btn btn-primary mt-8">Back to home</Link>
      </section>
    </PageTransition>
  );
}
