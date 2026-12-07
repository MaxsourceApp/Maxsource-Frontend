"use client";

import { useEffect, useState } from "react";

const AUTO_PLAY_INTERVAL = 3000;

export default function useCarouselAutoPlay({
  itemCount,
  currentIndex,
  onAdvance,
  enabled = true,
}: {
  itemCount: number;
  currentIndex: number;
  onAdvance: () => void;
  enabled?: boolean;
}) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      if (preference.matches) {
        setIsPlaying(false);
      }
    };

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const updateVisibility = () => {
      setIsPageVisible(document.visibilityState === "visible");
    };

    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (!enabled || itemCount < 2 || !isPlaying || !isPageVisible) {
      return;
    }

    const timer = window.setTimeout(onAdvance, AUTO_PLAY_INTERVAL);
    return () => window.clearTimeout(timer);
  }, [currentIndex, enabled, isPageVisible, isPlaying, itemCount, onAdvance]);

  return { isPlaying };
}
