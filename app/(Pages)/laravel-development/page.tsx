import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () =>
  getWordPressPageMetadata("laravel-development");

export default function LaravelDevelopmentPage() {
  return (
    <WordPressPageLayout slug="laravel-development">
      {/* Add Laravel Development-specific sections here, before the WordPress page content. */}
    </WordPressPageLayout>
  );
}
