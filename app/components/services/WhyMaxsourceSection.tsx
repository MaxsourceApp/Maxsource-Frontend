import Link from "next/link";
import type { WordPressPage } from "../../lib/wordpress-pages";
import SectionIntro from "../common/SectionIntro";
import {
  normalizeWordPressHtml,
  stripWordPressTagsPreservingBreaks,
} from "../common/WordPressText";

const headingPattern = /<h2\b[^>]*>([\s\S]*?)<\/h2>/i;

export default function WhyMaxsourceSection({ page }: { page: WordPressPage }) {
  const content = page.acf?.why_maxsource?.trim();
  if (!content) {
    return null;
  }

  const normalizedContent = normalizeWordPressHtml(content);
  const headingMatch = headingPattern.exec(normalizedContent);
  const heading = headingMatch?.[1];
  const actionMatch =
    page.slug === "partner-with-us"
      ? /<a\b([^>]*)>([\s\S]*?)<\/a>/i.exec(normalizedContent)
      : null;
  const hrefMatch = actionMatch
    ? /\bhref=(["'])(.*?)\1/i.exec(actionMatch[1])
    : null;
  const actionLabel = actionMatch
    ? stripWordPressTagsPreservingBreaks(actionMatch[2])
    : "";
  const actionHref =
    hrefMatch?.[2] && hrefMatch[2] !== "#" && hrefMatch[2].startsWith("/")
      ? hrefMatch[2]
      : "/contact/";
  const contentWithoutAction = actionMatch
    ? normalizedContent.replace(actionMatch[0], "")
    : normalizedContent;
  const eyebrow = headingMatch
    ? stripWordPressTagsPreservingBreaks(contentWithoutAction.slice(0, headingMatch.index)) || "Why Maxsource"
    : "Why Maxsource";
  const description = headingMatch
    ? contentWithoutAction.slice(headingMatch.index + headingMatch[0].length).trim()
    : contentWithoutAction;
  const sectionId = `why-maxsource-${page.id}`;

  return (
    <section
      className="why-maxsource"
      aria-labelledby={heading ? sectionId : undefined}
      aria-label={heading ? undefined : eyebrow}
    >
      <div className="why-maxsource__inner">
        <SectionIntro
          smallTitle={eyebrow}
          title={heading ? stripWordPressTagsPreservingBreaks(heading) : undefined}
          description={description ? stripWordPressTagsPreservingBreaks(description) : undefined}
          highlight={["Maxsource", "Since 2013", "one-stop"]}
          action={
            actionLabel ? (
              <Link className="button" href={actionHref}>
                {actionLabel}
              </Link>
            ) : undefined
          }
          titleId={heading ? sectionId : undefined}
        />
      </div>
    </section>
  );
}
