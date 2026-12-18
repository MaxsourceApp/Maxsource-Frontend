import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () => getWordPressPageMetadata("remote-teams");

export default function RemoteTeamsPage() {
  return (
    <WordPressPageLayout slug="remote-teams">
      {/* Add Remote Teams-specific sections here, before the WordPress page content. */}
    </WordPressPageLayout>
  );
}
