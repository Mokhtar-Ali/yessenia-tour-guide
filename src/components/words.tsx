import { Fragment, type CSSProperties } from "react";

type WordsProps = {
  text: string;
};

/**
 * Splits a title into words that slide up from behind a mask once the title scrolls into view.
 * The text stays real text, so screen readers and search engines read the title normally.
 * The last word is the key word and is set heavier, so a light headline still has one bold word.
 * Animation is driven by the data-reveal attribute and the CSS in globals.css.
 */
export function Words({ text }: WordsProps) {
  const words = text.split(" ").filter(Boolean);
  return (
    <span data-reveal="words">
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="word-mask">
            <span
              className={index === words.length - 1 ? "word font-semibold" : "word"}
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
