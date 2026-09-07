import { athleteIndexFaq, athletes, athleteIndexSeo } from "@/lib/athletes";
import { absoluteUrl } from "@/lib/siteUrl";

export function AthleteIndexSchema() {
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: athleteIndexSeo.title,
    description: athleteIndexSeo.description,
    url: absoluteUrl("/bodybuilders"),
    inLanguage: ["en", "de"],
    publisher: {
      "@type": "Organization",
      name: "Armstrong",
      url: absoluteUrl("/"),
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: athletes.map((athlete, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/bodybuilders/${athlete.slug}`),
        name: athlete.name,
      })),
    },
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: athleteIndexFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
        inLanguage: item.lang,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
    </>
  );
}
