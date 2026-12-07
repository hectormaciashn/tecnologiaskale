import { Fragment } from "react";

type Props = {
  text: string;
  className?: string;
  /** Index offset so several SplitWords can stagger as one sentence. */
  start?: number;
};

/** Wraps each word in a mask so it can slide up into place. Plain text for crawlers and screen readers. */
export function SplitWords({ text, className, start = 0 }: Props) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="split-word">
            <span style={{ "--i": start + i } as React.CSSProperties}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
