import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () =>
  getWordPressPageMetadata("python-development");

export default function PythonDevelopmentPage() {
  return (
    <WordPressPageLayout slug="python-development">
      {/* Add Python Development-specific sections here, before the WordPress page content. */}
    </WordPressPageLayout>
  );
}
