"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { useQueryStates, type UseQueryStatesKeysMap, type Values } from "nuqs";

/**
 * Isolated query-string synchronizer meant to be mounted inside `<Suspense fallback={null}>`.
 * Keeping `useQueryStates` (which reads `useSearchParams()`) inside this tiny leaf avoids
 * Next.js bailing out of SSR for the entire calculator form & results.
 */
export function QuerySync<T extends UseQueryStatesKeysMap>({
  parsers,
  onSync,
  setQRef,
}: {
  parsers: T;
  onSync: (q: Values<T>) => void;
  setQRef: MutableRefObject<((next: Partial<Values<T>> | null) => void) | null>;
}) {
  const [q, setQ] = useQueryStates(parsers, { history: "replace", scroll: false });
  const isFirst = useRef(true);

  useEffect(() => {
    setQRef.current = (next) => {
      void setQ(next as Parameters<typeof setQ>[0]);
    };
  }, [setQ, setQRef]);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      if (typeof window !== "undefined" && !window.location.search) return;
    }
    onSync(q);
  }, [q, onSync]);

  return null;
}
