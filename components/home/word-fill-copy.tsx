import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactNode,
} from "react";
import { WordFillScroll } from "./word-fill-scroll";

export function WordFillCopy({ children }: { children: ReactNode }) {
  let wordCount = 0;
  const paragraphs = Children.map(children, (paragraph) => {
    if (
      !isValidElement<{ children?: ReactNode }>(paragraph) ||
      paragraph.type !== "p"
    ) {
      return paragraph;
    }

    const content = Children.map(paragraph.props.children, (part) => {
      if (typeof part !== "string") return part;

      return part.split(/(\s+)/).map((token, index) =>
        token.trim() ? (
          <span
            key={index}
            className="word-fill"
            style={{ "--word-index": wordCount++ } as CSSProperties}
          >
            {token}
          </span>
        ) : (
          token
        ),
      );
    });

    return cloneElement(paragraph, undefined, content);
  });

  return <WordFillScroll wordCount={wordCount}>{paragraphs}</WordFillScroll>;
}
