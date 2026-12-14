
import type { Metadata } from "next";
import WordPressPageLayout from "./components/common/WordPressPageLayout";
import { getWordPressPage } from "./lib/wordpress-pages";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getWordPressPage("home");
  const featuredImage = page?._embedded?.["wp:featuredmedia"]?.[0];

  if (!featuredImage) {
    return {};
  }

  return {
    openGraph: {
      images: [
        {
          url: featuredImage.source_url,
          alt: featuredImage.alt_text ?? page.title.rendered,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: [featuredImage.source_url],
    },
  };
}

export default function Home() {
  return <WordPressPageLayout slug="home" />;
}
