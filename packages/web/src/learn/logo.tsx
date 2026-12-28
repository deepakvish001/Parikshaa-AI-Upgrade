import { MarkP } from "@parikshaa/brand/react";
import "./logo.css";

/**
 * The mark and the name beside it: a picture, so its place (a link, a heading) says "Parikshaa" for it. The word is drawn by
 * logo.css: written here, a page that also names Parikshaa would say it twice.
 */
export function Name() {
  return (
    <span className="lg-name" aria-hidden="true">
      <MarkP />
    </span>
  );
}
