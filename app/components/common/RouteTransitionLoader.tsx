"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import PageLoadingSkeleton from "./PageLoadingSkeleton";

export default function RouteTransitionLoader({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [pendingPath, setPendingPath] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const visibleSinceRef = useRef<number | null>(null);

  useEffect(() => {
    function startForPath(destinationPath: string) {
      if (destinationPath !== pathname) {
        visibleSinceRef.current = Date.now();
        setPendingPath(destinationPath);
        setIsVisible(true);
      }
    }

    function handleClick(event: MouseEvent) {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const link = event.target.closest("a[href]");
      if (
        !(link instanceof HTMLAnchorElement) ||
        link.hasAttribute("download") ||
        (link.target && link.target !== "_self")
      ) {
        return;
      }

      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin) return;

      window.setTimeout(() => {
        if (event.defaultPrevented) {
          startForPath(destination.pathname);
        }
      }, 0);
    }

    function handlePopState() {
      startForPath(window.location.pathname);
    }

    document.addEventListener("click", handleClick);
    window.addEventListener("popstate", handlePopState);
    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [pathname]);

  useEffect(() => {
    if (!pendingPath) return;
    if (pendingPath === pathname) {
      const visibleSince = visibleSinceRef.current ?? Date.now();
      const remainingTime = Math.max(0, 350 - (Date.now() - visibleSince));
      const finishTimer = window.setTimeout(() => {
        setPendingPath(null);
        setIsVisible(false);
        visibleSinceRef.current = null;
      }, remainingTime);
      return () => window.clearTimeout(finishTimer);
    }

    const safetyTimer = window.setTimeout(() => {
      setPendingPath(null);
      setIsVisible(false);
      visibleSinceRef.current = null;
    }, 15000);

    return () => window.clearTimeout(safetyTimer);
  }, [pathname, pendingPath]);

  return isVisible ? <PageLoadingSkeleton /> : children;
}
