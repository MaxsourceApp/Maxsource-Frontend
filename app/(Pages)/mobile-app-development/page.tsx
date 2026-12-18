import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () =>
  getWordPressPageMetadata("mobile-app-development");

export default function MobileAppDevelopmentPage() {
  return (
    <WordPressPageLayout slug="mobile-app-development">
      {/* Add Mobile App Development-specific sections here, before the WordPress page content. */}
    </WordPressPageLayout>
  );
}
