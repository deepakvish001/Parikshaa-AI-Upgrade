import { Scene } from "@parikshaa/brand/scene";
import "@parikshaa/brand/scene.css";

/** The interactive picture of an item as Learn draws it under the statement (ContentItem.tsx's preview): a chunk of its own. */
export default function ScenePreview({ doc, alt, lang }: { readonly doc: unknown; readonly alt: string; readonly lang: string }) {
  return (
    <section className="content-scene" aria-label="Interactive picture, as learners see it">
      <Scene doc={doc} alt={alt} lang={lang === "hi-Latn" ? "hi-Latn" : "en"} />
    </section>
  );
}
