import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () =>
  getWordPressPageMetadata("ruby-on-rails-development");

export default function RubyOnRailsDevelopmentPage() {
  return (
    <WordPressPageLayout slug="ruby-on-rails-development">
      {/* Add Ruby on Rails Development-specific sections here, before the WordPress page content. */}
    </WordPressPageLayout>
  );
}
