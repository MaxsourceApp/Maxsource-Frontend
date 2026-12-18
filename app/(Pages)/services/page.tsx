import HowItWorksSection from "../../components/common/HowItWorksSection";
import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import ServicesDirectorySection from "../../components/services/ServicesDirectorySection";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () => getWordPressPageMetadata("services");

export default function ServicesPage() {
  return (
    <WordPressPageLayout slug="services">
      <ServicesDirectorySection />
      <HowItWorksSection />
    </WordPressPageLayout>
  );
}
