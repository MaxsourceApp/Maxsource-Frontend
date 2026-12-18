import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () => getWordPressPageMetadata("thankyou");

export default function ThankyouPage() {
  return <WordPressPageLayout slug="thankyou" />;
}
