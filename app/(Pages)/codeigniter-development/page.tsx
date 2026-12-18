import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () =>
  getWordPressPageMetadata("codeigniter-development");

export default function CodeigniterDevelopmentPage() {
  return (
    <WordPressPageLayout slug="codeigniter-development">
      {/* Add CodeIgniter Development-specific sections here, before the WordPress page content. */}
    </WordPressPageLayout>
  );
}
