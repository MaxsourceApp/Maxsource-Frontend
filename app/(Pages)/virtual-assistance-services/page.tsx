import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () =>
  getWordPressPageMetadata("virtual-assistance-services");

export default function VirtualAssistanceServicesPage() {
  return (
    <WordPressPageLayout slug="virtual-assistance-services">
      {/* Add Virtual Assistance Services-specific sections here, before the WordPress page content. */}
      <section>
    <h2>Our Story</h2>
    <p>About-specific content goes here.</p>
  </section>
   
    </WordPressPageLayout>
  );
}
