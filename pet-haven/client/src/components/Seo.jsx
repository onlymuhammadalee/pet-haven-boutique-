import { Helmet } from "react-helmet-async";

export default function Seo({ title, description, path = "/" }) {
  const full = `${title} · Pet Haven Boutique`;
  const url = `https://pethaven.example${path}`;
  return (
    <Helmet>
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={full} />
      <meta name="twitter:description" content={description} />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "PetStore",
          name: "Pet Haven Boutique",
          address: { "@type": "PostalAddress", addressLocality: "Amsterdam", addressCountry: "NL" },
          url,
        })}
      </script>
    </Helmet>
  );
}
