import { Suspense, useState, type ReactNode } from "react";
import type { WebSetup } from "@parikshaa/core/web";
import { PlainCode } from "../../components/PlainCode.tsx";
import { useLearn } from "../context.tsx";
import type { EditorSettings } from "../editor-sizes.ts";
import { CodeXml } from "../icons.tsx";
import { fill } from "../text.ts";
import { useBuild } from "./builder.ts";
import { CodeEditor } from "./editor.tsx";
import { inFolders, KindMark } from "./FileList.tsx";
import { Columns, Page } from "./glyphs.tsx";
import { languageOf, modeOf } from "./modes.ts";
import { Preview } from "./Preview.tsx";
import type { SolutionFiles } from "./solution.ts";
import { SW } from "./words.ts";

const nothing = () => undefined;

/** The solution's own page, running as the learner's does. */
export function SolutionPage({ solution, entry }: { readonly solution: SolutionFiles; readonly entry: string }) {
  const building = useBuild(solution.files);
  return <Preview building={building} entry={entry} title={SW.solutionFrame} fresh={nothing} hear={nothing} onProblems={null} />;
}

type View = "both" | "page" | "code";
const VIEWS = [
  ["both", SW.viewBoth, <Columns key="i" />],
  ["page", SW.viewPage, <Page key="i" />],
  ["code", SW.viewCode, <CodeXml key="i" />],
] as const;

/** The tab "Solution" once the editorial is open: the solution as a project, file by file and as a page, over the editorial in short. */
export function Solution({ solution, setup, dark, settings, onUse, children }: { readonly solution: SolutionFiles; readonly setup: WebSetup; readonly dark: boolean; readonly settings: EditorSettings; readonly onUse: (() => void) | null; readonly children: ReactNode }) {
  const { t } = useLearn();
  const page = setup.runs === undefined;
  const [view, setView] = useState<View>("code");
  const [at, setAt] = useState(solution.changed[0]!);
  const code = { value: solution.files[at] ?? "", language: languageOf(at), label: fill(t(SW.solutionOf), { file: at }), disabled: true, onChange: nothing };
  const mode = modeOf(at);
  return (
    <>
      <section className="sto-sol" aria-label={t(SW.solutionFiles)}>
        <div className="sto-sol-h">
          <h3>{t(SW.solutionFiles)}</h3>
          {page ? (
            <div className="sto-sizes" role="group" aria-label={t(SW.viewAs)}>
              {VIEWS.map(([id, label, glyph]) => (
                <button key={id} type="button" aria-pressed={view === id} aria-label={t(label)} title={t(label)} onClick={() => setView(id)}>
                  {glyph}
                </button>
              ))}
            </div>
          ) : null}
        </div>
        {view === "page" ? null : (
          <div className="sto-sol-code">
            <ul data-content>
              {inFolders(Object.keys(solution.files)).map((path) => (
                <li key={path}>
                  <button type="button" aria-current={path === at ? "true" : undefined} title={path} onClick={() => setAt(path)}>
                    <KindMark path={path} />
                    <span className="sto-file-n">{path}</span>
                    {solution.changed.includes(path) ? (
                      <>
                        <span className="sto-changed" aria-hidden="true" />
                        <span className="ln-sr">, {t(SW.changedFile)}</span>
                      </>
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
            <div className={`lw-editor${settings.font === "system" ? " lw-own-font" : ""}`} {...(settings.colours === "dark" ? { "data-theme": "dark" } : {})} data-content>
              <Suspense fallback={<PlainCode {...code} className="lw-plain" />}>
                <CodeEditor key={at} {...code} {...(mode === undefined ? {} : { mode })} dark={dark} fontSize={settings.fontSize} />
              </Suspense>
            </div>
          </div>
        )}
        {page && view !== "code" ? (
          <div className="sto-sol-page">
            <SolutionPage solution={solution} entry={setup.entry} />
          </div>
        ) : null}
        {onUse === null ? null : (
          <button type="button" className="ln-btn ln-btn-sm" onClick={onUse}>
            {t(SW.useSolution)}
          </button>
        )}
      </section>
      {children}
    </>
  );
}
