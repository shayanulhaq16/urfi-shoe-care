
export default function Schema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Urfi Show Care",
    "url": "https://urfi-show-care.vercel.app/",
    "description": "Discover shoe care products to clean, protect and maintain your footwear."
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema)
      }}
    />
  );
}
