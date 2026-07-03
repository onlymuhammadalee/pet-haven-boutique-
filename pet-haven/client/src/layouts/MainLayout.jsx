import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import Chrome from "../components/Chrome.jsx";

export default function MainLayout({ children }) {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-cream">
        Skip to content
      </a>
      <Navbar />
      <Chrome />
      <main id="main" className="flex-1 pt-24">{children}</main>

      <a
        href="https://wa.me/31000000000"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-24 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition hover:scale-105"
      >
        <i className="bi bi-whatsapp text-2xl" />
      </a>

      <Footer />
    </div>
  );
}
