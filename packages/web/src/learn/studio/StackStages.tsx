import { useMemo } from "react";
import { FAMILY_SCREEN } from "@parikshaa/core/browser";
import { toneClass } from "../box.tsx";
import { ScreenLink, useLearn } from "../context.tsx";
import { Loading, useProblemSet } from "../data.tsx";
import { FP, stagesOfParts } from "../family-path.tsx";
import { fill } from "../text.ts";
import { langOf } from "../text-lang.ts";
import { SW } from "./words.ts";

/** The stages of Web Problems that have problems, each a way to its list (Stack.tsx): fetched when it opens. */
export default function StackStages() {
  const { t } = useLearn();
  const set = useProblemSet("web");
  const stages = useMemo(() => (set.data === undefined ? [] : stagesOfParts(set.data.parts, set.data.problems).filter((s) => s.n > 0)), [set.data]);
  if (set.isPending) return <Loading shape="list" />;
  if (stages.length === 0) return <p className="ln-faint lw-small">{t(SW.stackNone)}</p>;
  return (
    <nav aria-label={t(SW.stackMore)}>
      <p className="sto-stages-h">{t(SW.stackMore)}</p>
      <ul>
        {stages.map((s) => (
          <li key={s.key}>
            <ScreenLink to={`${FAMILY_SCREEN.web}?stage=${s.key}`} className={`sto-stage-link ${toneClass(s.look.tone)}`}>
              <span className="sto-stage-dot" aria-hidden="true" />
              <span className="ln-grow" lang={langOf(s.lang)}>
                {s.title}
              </span>{" "}
              <small className="ln-faint">{s.done > 0 ? fill(FP.done, { done: s.done, n: s.n }) : s.n === 1 ? FP.one : fill(FP.problems, { n: s.n })}</small>
            </ScreenLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
