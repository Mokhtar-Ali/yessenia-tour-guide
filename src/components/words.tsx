import { Fragment, type CSSProperties } from "react";

type WordsProps = {
  text: string;
  /** The key word to set heavier, e.g. the place name. Use on the hero headline only. */
  emphasis?: string;
};

/**
 * Splits a title into words that slide up from behind a mask once the title scrolls into view.
 * The text stays real text, so screen readers and search engines read the title normally.
 * With emphasis, that word is set heavier.
 * Animation is driven by the data-reveal attribute and the CSS in globals.css.
 */
export function Words({ text, emphasis }: WordsProps) {
  const words = text.split(" ").filter(Boolean);
  return (
    <span suppressHydrationWarning data-reveal="words">
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="word-mask">
            <span
              className={emphasis && word.replace(/[^\p{L}]/gu, "") === emphasis ? "word font-semibold" : "word"}
              style={{ "--i": index } as CSSProperties}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </span>
  );
}
