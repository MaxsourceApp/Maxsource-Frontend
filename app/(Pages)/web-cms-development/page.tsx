import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () =>
  getWordPressPageMetadata("web-cms-development");

export default function WebCmsDevelopmentPage() {
  return (
    <WordPressPageLayout slug="web-cms-development">
      {/* Add Web & CMS Development-specific sections here, before the WordPress page content. */}
    </WordPressPageLayout>
  );
}
