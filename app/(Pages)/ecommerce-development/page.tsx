import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () =>
  getWordPressPageMetadata("ecommerce-development");

export default function EcommerceDevelopmentPage() {
  return (
    <WordPressPageLayout slug="ecommerce-development">
      {/* Add Ecommerce Development-specific sections here, before the WordPress page content. */}
    </WordPressPageLayout>
  );
}
