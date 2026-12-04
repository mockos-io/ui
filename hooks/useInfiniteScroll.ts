"use client";

import { useEffect, useState } from "react";

type UseInfiniteScrollOptions = {
  enabled: boolean;
  onLoadMore: () => void;
  rootMargin?: string;
};

export default function useInfiniteScroll({
  enabled,
  onLoadMore,
  rootMargin = "300px",
}: UseInfiniteScrollOptions) {
  const [sentinel, setSentinel] = useState<Element | null>(null);

  useEffect(() => {
    if (!enabled || !sentinel || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          onLoadMore();
        }
      },
      { rootMargin },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [enabled, onLoadMore, rootMargin, sentinel]);

  return setSentinel;
}
