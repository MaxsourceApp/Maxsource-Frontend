import WordPressPageLayout from "../../components/common/WordPressPageLayout";
import ContactFormSection from "../../components/contact/ContactFormSection";
import { getWordPressPageMetadata } from "../../lib/wordpress-pages";

export const generateMetadata = () => getWordPressPageMetadata("contact");

export default function ContactPage() {
  return (
    <WordPressPageLayout slug="contact">
      <ContactFormSection />
    </WordPressPageLayout>
  );
}
