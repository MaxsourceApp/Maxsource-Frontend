"use client";

import { useEffect, useState, type ReactNode } from "react";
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

  useEffect(() => {
    function startForPath(destinationPath: string) {
      if (destinationPath !== pathname) {
        setPendingPath(destinationPath);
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
      const finishTimer = window.setTimeout(() => {
        setPendingPath(null);
        setIsVisible(false);
      }, 0);
      return () => window.clearTimeout(finishTimer);
    }

    const showTimer = window.setTimeout(() => setIsVisible(true), 120);
    const safetyTimer = window.setTimeout(() => {
      setPendingPath(null);
      setIsVisible(false);
    }, 15000);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [pathname, pendingPath]);

  return isVisible ? <PageLoadingSkeleton /> : children;
}
