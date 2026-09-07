import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AthletePage } from "@/components/athletes/AthletePage";
import { AthletePageSchema } from "@/components/athletes/AthletePageSchema";
import {
  ATHLETE_UPDATED,
  athleteBannerPath,
  getAthlete,
  getAthleteSlugs,
  getRelatedAthletes,
} from "@/lib/athletes";
import { getPostsByIds } from "@/lib/posts";
import { absoluteAssetUrl, absoluteUrl } from "@/lib/siteUrl";

interface AthleteRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAthleteSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: AthleteRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const athlete = getAthlete(slug);
  if (!athlete) {
    return {};
  }

  const url = absoluteUrl(`/bodybuilders/${athlete.slug}`);
  const imageUrl = absoluteAssetUrl(athleteBannerPath(athlete));
  const published = new Date(`${ATHLETE_UPDATED}T00:00:00Z`).toISOString();

  return {
    title: athlete.seoTitle,
    description: athlete.description,
    keywords: athlete.keywords,
    authors: [{ name: "Armstrong Team" }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: athlete.seoTitle,
      description: athlete.description,
      type: "article",
      url,
      siteName: "Armstrong",
      publishedTime: published,
      modifiedTime: published,
      locale: athlete.lang === "de" ? "de_DE" : "en_US",
      images: [{ url: imageUrl, alt: athlete.iconAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: athlete.seoTitle,
      description: athlete.description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function AthleteRoute({ params }: AthleteRouteProps) {
  const { slug } = await params;
  const athlete = getAthlete(slug);
  if (!athlete) {
    notFound();
  }

  const related = getRelatedAthletes(slug);
  const relatedPosts = getPostsByIds(athlete.relatedPostIds);

  return (
    <>
      <AthletePageSchema athlete={athlete} />
      <AthletePage
        athlete={athlete}
        related={related}
        relatedPosts={relatedPosts}
      />
    </>
  );
}
