import type { CSSProperties } from "react";

/** Start delay for a data-reveal element, for example style={delay(250)}. */
export function delay(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}
