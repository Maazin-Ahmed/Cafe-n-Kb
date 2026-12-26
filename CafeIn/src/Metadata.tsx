import { business, navigation } from "./data/business";
import { categories, items } from "./data/menu";
import { photos } from "./data/gallery";

export const canPublish = Boolean(
  items.length &&
  items.every((i) => categories.some((c) => c.id === i.categoryId)) &&
  photos.length &&
  business.address &&
  business.phone &&
  business.whatsapp &&
  business.directions,
);
export const origin =
  import.meta.env.PROD &&
  import.meta.env.VITE_CONTENT_APPROVED === "true" &&
  canPublish
    ? import.meta.env.VITE_SITE_ORIGIN
    : "";
export function Metadata({ path }: { path: string }) {
  const page = navigation.find((p) => p.path === path);
  const title =
    path === "/"
      ? "Cafe!n · Café & More in Kausar Baugh, Pune"
      : (page?.title ?? "Page not found") + " | Cafe!n";
  const description =
    page?.description ??
    "Return to the Cafe!n homepage to explore the menu and plan your visit.";
  const canonical = page && origin ? origin + path : "";
  const schema = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: business.name,
    sameAs: [business.instagram],
    address: business.address,
    alternateName: "Cafein",
    telephone: business.telephone,
    url: origin || undefined,
    hasMenu: origin && items.length ? origin + "/menu" : undefined,
    image: origin
      ? photos.map(
          (p) => origin + "/images/" + p.id + "-" + p.widths.at(-1) + ".webp",
        )
      : undefined,
  };
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={canonical ? "index,follow" : "noindex,nofollow"}
      />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={business.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={(origin || "") + "/share.jpg"} />
      <meta property="og:image:alt" content="Cafe!n wordmark" />
      <meta name="twitter:card" content="summary_large_image" />
      {canonical && (
        <>
          <link rel="canonical" href={canonical} />
          <meta property="og:url" content={canonical} />
        </>
      )}
      {page && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replaceAll("<", "\\u003c"),
          }}
        />
      )}
    </>
  );
}
