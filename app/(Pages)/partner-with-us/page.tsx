import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () =>
  getWordPressPageMetadata("partner-with-us");

export default function PartnerWithUsPage() {
  return <WordPressPageLayout slug="partner-with-us" />;
}
