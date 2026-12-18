
import WordPressPageLayout from "./components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "./lib/wordpress-pages";

export const generateMetadata = () => getWordPressPageMetadata("home");

export default function Home() {
  return <WordPressPageLayout slug="home" />;
}
