import type { Metadata } from "next";
import Script from "next/script";
import { AthleteNav } from "@/components/athletes/AthleteNav";
import { BlogPageRoot } from "@/components/blog/BlogPageRoot";
import { athleteIndexSeo } from "@/lib/athletes";
import { BLOG_THEME_INIT_SCRIPT } from "@/lib/colorScheme";
import { absoluteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: athleteIndexSeo.title,
  description: athleteIndexSeo.description,
  keywords: [...athleteIndexSeo.keywords],
  alternates: {
    canonical: absoluteUrl("/bodybuilders"),
  },
  openGraph: {
    title: athleteIndexSeo.title,
    description: athleteIndexSeo.description,
    type: "website",
    url: absoluteUrl("/bodybuilders"),
    siteName: "Armstrong",
  },
  twitter: {
    card: "summary_large_image",
    title: athleteIndexSeo.title,
    description: athleteIndexSeo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function BodybuildersLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Script id="blog-theme-init" strategy="beforeInteractive">
        {BLOG_THEME_INIT_SCRIPT}
      </Script>
      <BlogPageRoot>
        <AthleteNav />
        {children}
      </BlogPageRoot>
    </>
  );
}
