import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () => getWordPressPageMetadata("about-us");

export default function AboutUsPage() {
  return <WordPressPageLayout slug="about-us" />;
}

// Next commit