import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () =>
  getWordPressPageMetadata("healthcare-outsourcing");

export default function HealthcareOutsourcingPage() {
  return (
    <WordPressPageLayout slug="healthcare-outsourcing">
      {/* Add Healthcare Outsourcing-specific sections here, before the WordPress page content. */}
    </WordPressPageLayout>
  );
}
