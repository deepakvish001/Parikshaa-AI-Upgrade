import { useEffect } from "react";

const META = "hire-robots";
const NAME = "Parikshaa Jobs";
let asked = 0;

/**
 * The tab's title, and whether search engines are asked to pass the page by (§10 F17: set by script, as the site has
 * no server-written pages; S18: an unverified company's pages are never listed).
 */
export function useTitle(title: string, { noindex = false }: { readonly noindex?: boolean } = {}): void {
  useEffect(() => {
    document.title = title === "" ? NAME : `${title} · ${NAME}`;
  }, [title]);
  useEffect(() => {
    if (!noindex) return;
    asked += 1;
    if (document.querySelector(`meta[data-by="${META}"]`) === null) {
      const meta = Object.assign(document.createElement("meta"), { name: "robots", content: "noindex" });
      meta.dataset["by"] = META;
      document.head.append(meta);
    }
    return () => {
      asked -= 1;
      if (asked === 0) document.querySelector(`meta[data-by="${META}"]`)?.remove();
    };
  }, [noindex]);
}
