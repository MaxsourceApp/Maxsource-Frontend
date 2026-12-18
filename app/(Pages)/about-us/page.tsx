import type { Metadata } from "next";
import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPage } from "../../lib/wordpress-pages";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getWordPressPage("about-us");
  if (!page) {
    return {};
  }

  const seo = page.yoast_head_json;
  const featuredImage = page._embedded?.["wp:featuredmedia"]?.[0];
  const imageUrl =
    featuredImage?.source_url ??
    seo?.og_image?.[0]?.url.replace(/^http:\/\//i, "https://");
  const title = seo?.title;
  const description = seo?.description;
  const siteName = seo?.og_site_name;
  const keywords = page.yoast_keywords ?? seo?.keywords;

  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(keywords ? { keywords } : {}),
    ...(siteName ? { applicationName: siteName } : {}),
    openGraph: {
      type: "website",
      ...(seo?.og_title || title ? { title: seo?.og_title ?? title } : {}),
      ...(seo?.og_description || description
        ? { description: seo?.og_description ?? description }
        : {}),
      ...(siteName ? { siteName } : {}),
      ...(imageUrl
        ? {
            images: [
              {
                url: imageUrl,
                alt: featuredImage?.alt_text ?? title ?? siteName,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: seo?.twitter_card === "summary" ? "summary" : "summary_large_image",
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

export default function AboutUsPage() {
  return <WordPressPageLayout slug="about-us" />;
}

// Next commit