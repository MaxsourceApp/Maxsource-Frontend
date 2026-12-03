import {
  normalizeWordPressHtml,
  stripWordPressTagsPreservingBreaks,
  wrapBareTextInParagraphs,
} from "../common/WordPressText";
import ApplicationForm from "./ApplicationForm";
import "./ApplyNowSection.css";

function getApplyContent(content: string) {
  const normalized = normalizeWordPressHtml(content).replace(/\r\n?/g, "\n");
  const heading = /<h2\b[^>]*>([\s\S]*?)<\/h2>/i.exec(normalized);
  const question = /<h5\b[^>]*>([\s\S]*?)<\/h5>/i.exec(normalized);
  const email = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.exec(normalized);
  const bodyStart = heading
    ? heading.index + heading[0].length
    : normalized.length;
  const bodyEnd = question?.index ?? normalized.length;
  const description = normalized.slice(bodyStart, bodyEnd).trim();

  return {
    eyebrow: stripWordPressTagsPreservingBreaks(
      normalized.slice(0, heading?.index ?? normalized.length),
    )
      .replace(/<br\s*\/?>/gi, " ")
      .trim(),
    title: heading?.[1] ?? "",
    description: wrapBareTextInParagraphs(
      description.replace(/\n/g, "<br />"),
      "apply-now__paragraph",
    ),
    question: question
      ? stripWordPressTagsPreservingBreaks(question[1])
      : "Have a question?",
    email: email?.[0] ?? "info@maxsourceworld.com",
  };
}

export default function ApplyNowSection({
  content,
}: { content: string }) {
  const applyContent = getApplyContent(content);
  const headingText = stripWordPressTagsPreservingBreaks(
    applyContent.title || "Let’s Add Wings To Your Career!",
  )
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  const careerHeading =
    /^(Let(?:'|’)?s Add Wings)\s+(To Your Career!?)(.*)$/i.exec(headingText);

  return (
    <section className="apply-now" aria-label="Apply for a role at Maxsource">
      <div className="apply-now__inner">
        <div className="apply-now__intro">
          {applyContent.eyebrow && (
            <p className="apply-now__eyebrow">
              <span />
              {applyContent.eyebrow}
            </p>
          )}
          {careerHeading ? (
            <h2>
              <span>{careerHeading[1]}</span>
              <span className="apply-now__title-highlight">
                {careerHeading[2]}
                {careerHeading[3]}
              </span>
            </h2>
          ) : applyContent.title ? (
            <h2
              dangerouslySetInnerHTML={{
                __html: normalizeWordPressHtml(applyContent.title),
              }}
            />
          ) : (
            <h2>Let&apos;s Add Wings To Your Career!</h2>
          )}
          {applyContent.description && (
            <div
              className="apply-now__description"
              dangerouslySetInnerHTML={{
                __html: normalizeWordPressHtml(applyContent.description),
              }}
            />
          )}
          <div className="apply-now__contact">
            <h3>{applyContent.question}</h3>
            <a href={`mailto:${applyContent.email}`}>{applyContent.email}</a>
          </div>
        </div>

        <ApplicationForm />
      </div>
    </section>
  );
}
