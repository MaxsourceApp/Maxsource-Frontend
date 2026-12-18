import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () => getWordPressPageMetadata("ai-solutions");

export default function AiSolutionsPage() {
  return (
    <WordPressPageLayout slug="ai-solutions">
      {/* Add AI Solutions-specific sections here, before the WordPress page content. */}
    </WordPressPageLayout>
  );
}
