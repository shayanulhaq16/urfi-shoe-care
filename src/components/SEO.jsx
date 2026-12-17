
import { Helmet } from "react-helmet-async";

export default function SEO({ title, description, path = "/" }) {
  const domain = "https://urfi-show-care.vercel.app";

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />

      <link
        rel="canonical"
        href={`${domain}${path}`}
      />

      <meta name="robots" content="index, follow" />
    </Helmet>
  );
}
