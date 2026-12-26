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

const TAB_ICON = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="#1f57f5"/><g transform="translate(18.5 19) scale(.62)"><path fill="#fff" d="M10 2H61L95 38 61 74H38L71 38 55 21H31V98H10Z"/><path fill="#4be3a0" d="M39 82H73V98H39Z"/></g></svg>',
)}`;

/** Put Learn's mark on the tab while Learn is on the page; the app's own comes back when it leaves. */
export function showTabIcon(): () => void {
  const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (link === null) return () => undefined;
  const was = link.href;
  link.href = TAB_ICON;
  return () => {
    link.href = was;
  };
}
