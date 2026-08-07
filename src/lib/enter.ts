import type { CSSProperties } from "react";

/**
 * `style` is typed as CSSProperties, which does not admit custom properties.
 * Widening it here keeps the stagger index type-safe at the call sites instead
 * of casting at each one.
 */
interface EnterStyle extends CSSProperties {
  "--enter-index"?: number;
}

/** Stagger position for the shared `.enter` animation. */
export const enterStyle = (index: number): EnterStyle => ({ "--enter-index": index });
