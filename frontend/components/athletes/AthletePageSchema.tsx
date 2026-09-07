import type { Athlete } from "@/lib/athletes";
import { ATHLETE_COUNTRIES, ATHLETE_UPDATED, athleteBannerPath } from "@/lib/athletes";
import { absoluteAssetUrl, absoluteUrl } from "@/lib/siteUrl";

interface AthletePageSchemaProps {
  athlete: Athlete;
}

export function AthletePageSchema({ athlete }: AthletePageSchemaProps) {
  const url = absoluteUrl(`/bodybuilders/${athlete.slug}`);
  const indexUrl = absoluteUrl("/bodybuilders");
  const country = ATHLETE_COUNTRIES[athlete.country];
  const inLanguage = athlete.lang === "de" ? "de" : "en";
  const published = new Date(`${ATHLETE_UPDATED}T00:00:00Z`).toISOString();

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: athlete.h1,
    description: athlete.description,
    datePublished: published,
    dateModified: published,
    inLanguage,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    image: absoluteAssetUrl(athleteBannerPath(athlete)),
    keywords: athlete.keywords.join(", "),
    articleSection: "Bodybuilding logs",
    author: {
      "@type": "Organization",
      name: "Armstrong",
      url: absoluteUrl("/"),
    },
    publisher: {
      "@type": "Organization",
      name: "Armstrong",
      url: absoluteUrl("/"),
    },
    about: {
      "@type": "Person",
      name: athlete.name,
      nationality: { "@type": "Country", name: country.name.en },
      description: athlete.summary,
    },
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Bodybuilders",
        item: indexUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: athlete.name,
        item: url,
      },
    ],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage,
    mainEntity: athlete.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
    </>
  );
}
