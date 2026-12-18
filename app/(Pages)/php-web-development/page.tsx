import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () =>
  getWordPressPageMetadata("php-web-development");

export default function PhpWebDevelopmentPage() {
  return (
    <WordPressPageLayout slug="php-web-development">
      {/* Add PHP Web Development-specific sections here, before the WordPress page content. */}
    </WordPressPageLayout>
  );
}
