import { useMemo, type ReactNode } from "react";
import type { ContestKind } from "@parikshaa/core/browser";
import { LearnProvider, type LearnState } from "../learn/context.tsx";
import { LearnDataScope, type LearnData } from "../learn/data.tsx";
import { draftLanguage, RichSourcesProvider, RichText, sourcesOf } from "../learn/visuals.tsx";
import { readEditorialVisual, type AfterEditorial } from "./after-api.ts";
import { useContest } from "./context.tsx";

/**
 * A past contest's released editorial with its dry runs and pictures, drawn by Learn's own reader (learn/visuals.tsx)
 * on whichever page the contest is: inside Learn's shell with what Learn already has, on the contest app's own page
 * with this one's site and session. Its dry runs are read from the contest (after-api.ts), which opens them with the
 * text: the problem's own page may still keep its editorial shut. A chunk of its own, fetched with the first one opened.
 */
export function ContestEditorial({ doc, kind, slug, refetch }: { readonly doc: AfterEditorial; readonly kind: ContestKind; readonly slug: string; readonly refetch: () => void; /** For the part that stands in when this one does not come (ContestAfter.tsx NotDrawn). */ readonly onLost?: () => void }) {
  const { site, embedded } = useContest();
  const sources = useMemo(
    () =>
      sourcesOf({ kind: "problem", slug: doc.slug, read: (client, key) => readEditorialVisual(client, kind, slug, doc.letter, key) }, doc, { codeLang: draftLanguage(site, doc.slug), refetch }),
    [doc, kind, slug, site, refetch],
  );
  const text = (
    <RichSourcesProvider value={sources}>
      <RichText source={doc.editorial} codeLines copy={{ label: "Copy", done: "Copied" }} />
    </RichSourcesProvider>
  );
  return embedded ? text : <AsLearn>{text}</AsLearn>;
}

const nothing = () => undefined;

/** What Learn's reader asks of the page around it, from the contest app's own. */
function AsLearn({ children }: { readonly children: ReactNode }) {
  const { site, practice, token, signedIn, signIn, signOut, theme, setTheme, href, navigate } = useContest();
  const learn = useMemo<LearnState>(
    () => ({ site, lang: "en", t: (words) => words[0], theme, setTheme, href, go: (path, replace = false) => navigate(path, { replace }), openSahayak: nothing, setHere: nothing, notify: nothing }),
    [site, theme, setTheme, href, navigate],
  );
  const data = useMemo<LearnData>(
    () => ({ site, client: practice, token, signedIn, arrived: { session: null, verify: null, signinError: null, next: null }, signIn, signOut: async () => signOut(), forget: signOut }),
    [site, practice, token, signedIn, signIn, signOut],
  );
  return (
    <LearnDataScope value={data}>
      <LearnProvider value={learn}>{children}</LearnProvider>
    </LearnDataScope>
  );
}
