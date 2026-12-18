import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () =>
  getWordPressPageMetadata("digital-marketing");

export default function DigitalMarketingPage() {
  return (
    <WordPressPageLayout slug="digital-marketing">
      {/* Add Digital Marketing-specific sections here, before the WordPress page content. */}
    </WordPressPageLayout>
  );
}
