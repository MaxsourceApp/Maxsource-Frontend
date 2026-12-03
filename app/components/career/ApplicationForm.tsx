"use client";

import {
  useEffect,
  useRef,
  useState,
  type DragEvent,
  type FormEvent,
} from "react";

const positions = [
  "Project Manager",
  "Graphic Designer",
  "Content Writer",
  "SEO Specialist",
  "Front End Developer",
  "AI Engineer",
];
const maxResumeSize = 10 * 1024 * 1024;
const allowedResumeTypes = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

function isAllowedResume(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase();
  return (
    ["pdf", "doc", "docx"].includes(extension ?? "") &&
    (!file.type || allowedResumeTypes.has(file.type)) &&
    file.size <= maxResumeSize
  );
}

export default function ApplicationForm() {
  const positionSelect = useRef<HTMLSelectElement>(null);
  const [resume, setResume] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const requestedPosition = new URLSearchParams(window.location.search).get(
      "position",
    );
    const select = positionSelect.current;
    if (requestedPosition && positions.includes(requestedPosition) && select) {
      select.value = requestedPosition;
    }
  }, []);

  function chooseResume(file?: File) {
    if (!file) {
      setResume(null);
      return;
    }

    if (!isAllowedResume(file)) {
      setError("Upload one PDF, DOC, or DOCX file no larger than 10 MB.");
      setResume(null);
      return;
    }

    setError("");
    setResume(file);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(false);
    chooseResume(event.dataTransfer.files[0]);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!resume) {
      setError("Please attach your CV before submitting.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    formData.set("resume", resume);
    setIsSubmitting(true);

    try {
      const response = await fetch(
        process.env.NEXT_PUBLIC_CONTACT_API_URL || "/api/contact",
        { method: "POST", body: formData },
      );
      let result: unknown;
      try {
        result = await response.json();
      } catch {
        throw new Error(
          `The application service returned an unexpected response (${response.status}). Please try again.`,
        );
      }

      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "We could not submit your application. Please try again.";
        throw new Error(message);
      }

      if (
        typeof result !== "object" ||
        result === null ||
        !("ok" in result) ||
        result.ok !== true
      ) {
        throw new Error("We could not submit your application. Please try again.");
      }

      setIsSubmitted(true);
    } catch (submissionError: unknown) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "We could not submit your application. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="application-form-card">
      {isSubmitted ? (
        <div className="application-form__success" role="status">
          <h2>Thank you for applying!</h2>
          <p>Your application has been received. We appreciate your interest in Maxsource.</p>
        </div>
      ) : (
        <form
          className="application-form"
          onSubmit={handleSubmit}
          aria-label="Job application form"
        >
          <div className="application-form__heading">
            <h2>Your Application</h2>
            <p>Tell us about yourself. Fields marked * are required.</p>
          </div>

          <fieldset>
            <legend>01 / Personal Details</legend>
            <div className="application-form__fields">
              <label>
                First name*
                <input
                  autoComplete="given-name"
                  name="firstName"
                  placeholder="Your first name"
                  required
                />
              </label>
              <label>
                Last name*
                <input
                  autoComplete="family-name"
                  name="lastName"
                  placeholder="Your last name"
                  required
                />
              </label>
              <label>
                Email*
                <input
                  autoComplete="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label>
                Phone*
                <input
                  autoComplete="tel"
                  name="phone"
                  type="tel"
                  placeholder="Your phone number"
                  required
                />
              </label>
              <label>
                City*
                <input
                  autoComplete="address-level2"
                  name="city"
                  placeholder="Your city"
                  required
                />
              </label>
              <label>
                Country*
                <input
                  autoComplete="country-name"
                  name="country"
                  placeholder="Your country"
                  required
                />
              </label>
              <label className="application-form__full-width">
                Address*
                <input
                  autoComplete="street-address"
                  name="address"
                  placeholder="Your street address"
                  required
                />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend>02 / Role &amp; Background</legend>
            <div className="application-form__fields">
              <label className="application-form__full-width">
                Position applying for*
                <select
                  name="position"
                  ref={positionSelect}
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select a position
                  </option>
                  {positions.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </label>
              <label className="application-form__full-width">
                Additional info
                <textarea
                  name="additionalInfo"
                  placeholder="Tell us about your experience and why you’d like to join us."
                  rows={3}
                  maxLength={5000}
                />
              </label>
            </div>
          </fieldset>

          <label
            className={`application-form__upload${isDragging ? " is-dragging" : ""}`}
            htmlFor="application-resume"
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <span className="application-form__upload-title">Add your CV*</span>
            <span className="application-form__upload-box">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
              >
                <path
                  d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15v4h14v-4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>
                <strong>{resume ? resume.name : "Click to upload or drag and drop"}</strong>
                <small>PDF, DOC or DOCX · 1 file · Max 10 MB</small>
              </span>
              <input
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                id="application-resume"
                name="resume"
                type="file"
                required
                onChange={(event) => chooseResume(event.target.files?.[0])}
              />
            </span>
          </label>

          <label className="application-form__honeypot" aria-hidden="true">
            Website
            <input
              autoComplete="off"
              name="website"
              tabIndex={-1}
              value=""
              readOnly
            />
          </label>

          {error && (
            <p className="application-form__error" role="alert">
              {error}
            </p>
          )}
          <button
            className="button application-form__submit"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
          <p className="application-form__note">
            Please check your details before submitting your application.
          </p>
        </form>
      )}
    </div>
  );
}
