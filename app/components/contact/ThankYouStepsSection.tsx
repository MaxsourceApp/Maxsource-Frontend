import type { WordPressPage } from "../../lib/wordpress-pages";
import SectionIntro from "../common/SectionIntro";
import WordPressText, {
  stripWordPressTagsPreservingBreaks,
} from "../common/WordPressText";

export default function ThankYouStepsSection({ page }: { page: WordPressPage }) {
  const acf = page.acf;
  if (!acf) {
    return null;
  }

  const introContent = acf.thankyou_steps_title ?? "";
  const headingMatch = /<h2\b[^>]*>([\s\S]*?)<\/h2>/i.exec(introContent);
  const smallTitle = headingMatch
    ? stripWordPressTagsPreservingBreaks(introContent.slice(0, headingMatch.index))
    : "";
  const title = stripWordPressTagsPreservingBreaks(
    headingMatch ? headingMatch[1] : introContent,
  );
  const description = headingMatch
    ? stripWordPressTagsPreservingBreaks(
        introContent.slice(headingMatch.index + headingMatch[0].length),
      )
    : "";

  const steps = Array.from({ length: 3 }, (_, index) => {
    const id = index + 1;
    const content = acf[`thankyou_step_column_${id}` as keyof typeof acf];
    if (typeof content !== "string" || !content.trim()) {
      return null;
    }

    const heading = /<h4\b[^>]*>([\s\S]*?)<\/h4>/i.exec(content);
    return {
      id,
      label: heading
        ? stripWordPressTagsPreservingBreaks(content.slice(0, heading.index))
        : `Step ${id}`,
      title: heading
        ? stripWordPressTagsPreservingBreaks(heading[1])
        : "",
      description: heading
        ? stripWordPressTagsPreservingBreaks(
            content.slice(heading.index + heading[0].length),
          )
        : stripWordPressTagsPreservingBreaks(content),
    };
  }).filter((step): step is NonNullable<typeof step> => step !== null);

  if (!title && !smallTitle && !description && steps.length === 0) {
    return null;
  }

  return (
    <section
      className="thank-you-steps-section"
      aria-labelledby={title ? "thank-you-steps-title" : undefined}
      aria-label={title ? undefined : smallTitle || "What happens next"}
    >
      <div className="thank-you-steps-section__inner">
        <SectionIntro
          smallTitle={smallTitle}
          title={title}
          description={description}
          highlight="three steps"
          titleId="thank-you-steps-title"
        />
        {steps.length > 0 && (
          <ol className="thank-you-steps-section__grid" aria-label="Project steps">
            {steps.map((step, index) => (
              <li
                className={`thank-you-steps-section__step${index === 0 ? " thank-you-steps-section__step--complete" : ""}`}
                key={step.id}
              >
                <p className="thank-you-steps-section__label">
                  <span aria-hidden="true" />
                  <WordPressText value={step.label} />
                </p>
                {step.title && <h3><WordPressText value={step.title} /></h3>}
                {step.description && (
                  <p className="thank-you-steps-section__description">
                    <WordPressText value={step.description} />
                  </p>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
