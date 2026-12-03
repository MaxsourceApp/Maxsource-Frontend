import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ApplyNowSection from "../../components/career/ApplyNowSection";
import CallToActionSection from "../../components/common/CallToActionSection";
import PageBanner from "../../components/common/PageBanner";
import { getWordPressPage } from "../../lib/wordpress-pages";

export const metadata: Metadata = {
  title: "Apply Now | Maxsource Technologies",
  description: "Explore a career at Maxsource Technologies and apply today.",
};

export default async function ApplyNowPage() {
  const page = await getWordPressPage("apply-now");

  if (!page) {
    notFound();
  }

  return (
    <main className="content-page">
      <PageBanner page={page} />
      <ApplyNowSection content={page.acf?.apply_now ?? ""} />
      <CallToActionSection page={page} />
    </main>
  );
}
