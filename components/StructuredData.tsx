import { CHEF_BRIE_CANONICAL_URL } from "@/lib/site-metadata";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "FoodEstablishment", "Caterer"],
  "@id": `${CHEF_BRIE_CANONICAL_URL}/#organization`,
  name: "Chef Brie LLC",
  alternateName: "Chef Brie",
  url: CHEF_BRIE_CANONICAL_URL,
  email: "chefbrie.01@gmail.com",
  telephone: "+1-609-213-4778",
  description:
    "Private chef and culinary storyteller offering weekly meal prep, micro-catering, brunch catering, and Brie's Supper Club experiences in New Jersey and Pennsylvania.",
  areaServed: [
    { "@type": "State", name: "New Jersey" },
    { "@type": "State", name: "Pennsylvania" },
  ],
  servesCuisine: ["Caribbean", "American", "Fusion", "Plant-based"],
  priceRange: "$$",
  sameAs: ["https://instagram.com/bellavita_015", "https://tiktok.com/@chef.brie8"],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
    />
  );
}