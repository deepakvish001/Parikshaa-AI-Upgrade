"use client";

import { useEffect, useRef } from "react";

/** The heading of the open letter. It takes the focus, so a screen reader says what has opened. */
export function LetterHeading({ title }: { title: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  return (
    <h2 ref={heading} tabIndex={-1}>
      {title}
    </h2>
  );
}
