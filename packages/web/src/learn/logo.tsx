import { MarkP } from "@parikshaa/brand/react";
import "./logo.css";

/**
 * The name, with the mark as its first letter: a picture, so its place (a link, a heading) says "Parikshaa" for it. The
 * letters after the mark are drawn by logo.css: written here, the page would read "arikshaa", which is not the name.
 */
export function Name() {
  return (
    <span className="lg-name" aria-hidden="true">
      <MarkP />
    </span>
  );
}
