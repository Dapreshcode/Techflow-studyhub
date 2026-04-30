import { useMemo } from "react";

/**
 * Generates stable, non-deterministic visual data ONCE.
 * Safe for Next.js, Framer Motion, and strict mode.
 *
 * @param {number} count
 * @param {(index: number) => object} generator
 */
export function useStableVisuals(count, generator) {
  return useMemo(
    () => Array.from({ length: count }, (_, i) => generator(i)),
    []
  );
}
