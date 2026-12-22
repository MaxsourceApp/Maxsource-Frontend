"use client";

import { useEffect, useRef, useState } from "react";

const STEP_INTERVAL_MS = 2500;

export default function RemoteTeamProcessTimeline({
  steps,
  pageId,
}: {
  steps: { number: string; label: string }[];
  pageId: number;
}) {
  const timelineRef = useRef<HTMLOListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [canAnimate, setCanAnimate] = useState(false);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(timeline);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateAnimationPreference = () => {
      setCanAnimate(
        !motionPreference.matches && document.visibilityState === "visible",
      );
    };

    updateAnimationPreference();
    motionPreference.addEventListener("change", updateAnimationPreference);
    document.addEventListener("visibilitychange", updateAnimationPreference);
    return () => {
      motionPreference.removeEventListener("change", updateAnimationPreference);
      document.removeEventListener("visibilitychange", updateAnimationPreference);
    };
  }, []);

  useEffect(() => {
    if (!isInView || !canAnimate || steps.length < 2) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % steps.length);
    }, STEP_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, canAnimate, isInView, steps.length]);

  return (
    <ol
      className="remote-team-process__steps"
      ref={timelineRef}
      data-animated={steps.length > 1 ? "true" : "false"}
      data-paused={!canAnimate || !isInView ? "true" : "false"}
    >
      {steps.map((step, index) => {
        const state =
          index === activeIndex
            ? "active"
            : index < activeIndex ? "complete" : "upcoming";
        const connection =
          index < activeIndex
            ? "complete"
            : index === activeIndex && index < steps.length - 1
              ? "drawing"
              : "upcoming";

        return (
          <li
            className={`remote-team-process__step remote-team-process__step--${state}`}
            key={`${pageId}-remote-process-${step.number}-${index}`}
            aria-current={state === "active" ? "step" : undefined}
            data-connection={connection}
          >
            <span className="remote-team-process__marker">
              {step.number.padStart(2, "0")}
            </span>
            <span className="remote-team-process__label">{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}
