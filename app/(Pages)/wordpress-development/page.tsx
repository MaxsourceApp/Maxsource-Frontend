import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () =>
  getWordPressPageMetadata("wordpress-development");

export default function WordpressDevelopmentPage() {
  return (
    <WordPressPageLayout slug="wordpress-development">
      {/* Add WordPress Development-specific sections here, before the WordPress page content. */}
    </WordPressPageLayout>
  );
}
