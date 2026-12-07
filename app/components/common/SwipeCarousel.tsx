"use client";

import {
  Children,
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import useCarouselAutoPlay from "./useCarouselAutoPlay";

export default function SwipeCarousel({
  children,
  className,
  label,
  resetKey,
}: {
  children: ReactNode;
  className: string;
  label: string;
  resetKey?: string | number;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrollable, setIsScrollable] = useState(false);
  const itemCount = Children.count(children);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    const updateScrollable = () => {
      setIsScrollable(viewport.scrollWidth > viewport.clientWidth + 1);
    };

    updateScrollable();
    const observer = new ResizeObserver(updateScrollable);
    observer.observe(viewport);
    Array.from(viewport.children).forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [itemCount]);

  useLayoutEffect(() => {
    if (resetKey === undefined || !viewportRef.current) {
      return;
    }

    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    viewportRef.current.scrollTo({ left: 0, behavior });
    setActiveIndex(0);
  }, [resetKey]);

  const goToItem = useCallback((index: number) => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    const item = viewport.children.item(index);
    if (!(item instanceof HTMLElement)) {
      return;
    }

    viewport.scrollTo({ left: item.offsetLeft, behavior: "smooth" });
    setActiveIndex(index);
  }, []);

  const advanceItem = useCallback(() => {
    goToItem((activeIndex + 1) % itemCount);
  }, [activeIndex, goToItem, itemCount]);
  useCarouselAutoPlay({
    itemCount,
    currentIndex: activeIndex,
    onAdvance: advanceItem,
    enabled: isScrollable,
  });

  function updateActiveItem() {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    const viewportLeft = viewport.getBoundingClientRect().left;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(viewport.children).forEach((item, index) => {
      const distance = Math.abs(item.getBoundingClientRect().left - viewportLeft);
      if (distance < closestDistance) {
        closestIndex = index;
        closestDistance = distance;
      }
    });

    setActiveIndex(closestIndex);
  }

  return (
    <>
      <div
        className={`swipe-carousel ${className}`}
        ref={viewportRef}
        onScroll={updateActiveItem}
        role="region"
        aria-label={label}
      >
        {children}
      </div>
      {itemCount > 1 && (
        <div
          className="swipe-carousel__controls"
          role="group"
          aria-label={`${label} navigation`}
        >
          <div className="swipe-carousel__pagination">
            {Array.from({ length: itemCount }, (_, index) => (
              <button
                className={index === activeIndex ? "is-active" : ""}
                type="button"
                key={index}
                aria-label={`Show ${label.toLowerCase()} ${index + 1}`}
                aria-pressed={index === activeIndex}
                onClick={() => goToItem(index)}
              />
            ))}
          </div>
          <span className="swipe-carousel__hint">Swipe <span aria-hidden="true">→</span></span>
        </div>
      )}
    </>
  );
}
