"use client";

import { useEffect } from "react";

/** Marks the page once its buttons and links answer: <html data-site="usable">. */
export function UsableMark() {
  useEffect(() => {
    document.documentElement.dataset.site = "usable";
  }, []);
  return null;
}
