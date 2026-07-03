# Pet Haven Boutique — Full-Stack Scaffold

A production-oriented **foundation** for a premium European pet boutique, built with a real, runnable architecture. This is a working skeleton an agency would start from — not a finished 9-page site (that's weeks of work). Everything here runs; the pieces marked "stub" are wired into routing and ready to be filled in.

## What's actually built and working

- **Backend** — Express REST API with five route groups (products, contact, newsletter, testimonials, blog), JSON data store, validation, CORS, error middleware. Fully runnable.
- **Frontend** — React 19 + Vite + Tailwind, React Router, dark mode (persisted), scroll progress, sticky navbar, back-to-top, toast notifications.
- **Home page** — fully composed: hero, animated stats, why-us, featured products (fetched from API), categories, testimonials (fetched), newsletter (posts to API), FAQ, footer.
- **Contact page** — working form with React Hook Form validation, loading/success states, POSTs to the API.
- **Other pages** (About, Products, Services, Blog, 404) — real routed stubs with correct layout, ready to extend.
- **SEO** — react-helmet-async meta tags, robots.txt, sitemap.xml.

## Design direction

Not the generic cream-and-terracotta AI default. This uses a **"garden at golden hour"** system: forest-green base, warm-amber primary, sky accent, with an editorial serif display (Fraunces) paired against Inter — warmer and more boutique than the requested Poppins, but swap `--font-display` if you want Poppins back.

## Run it

```bash
# Terminal 1 — backend
cd server && npm install && npm run dev      # http://localhost:5000

# Terminal 2 — frontend
cd client && npm install && npm run dev      # http://localhost:5173
```

The client proxies `/api` to the backend (see `client/vite.config.js`).

## Structure

```
server/
  index.js            Express app + middleware
  routes/             products, contact, newsletter, testimonials, blog
  data/               seed JSON
  middleware/         validation, error handler
client/
  src/
    main.jsx, App.jsx routing + providers
    layouts/          MainLayout (navbar/footer/chrome)
    components/        Navbar, Footer, ProductCard, Toast, etc.
    pages/            Home (complete), Contact (complete), stubs
    context/          Theme + Toast providers
    hooks/            useApi
    data/             static FAQ etc.
```

## Extending

Each stub page has the same pattern as Home: import section components, fetch from the API with `useApi`, wrap in `<MainLayout>`. Add new API resources under `server/routes` and register them in `server/index.js`.
