import { useId } from "react";
import { labPath, useLabAtHand } from "../api-labs.ts";
import { Bar, Box } from "../box.tsx";
import { ScreenLink } from "../context.tsx";
import { ArrowRight } from "../icons.tsx";
import { langOf } from "../text-lang.ts";

/**
 * Today: the lab the learner last worked in and has not finished, while the screen Labs is on (docs/learn/DATA-LABS.md
 * §4b). Nothing while it loads, when it fails, or when there is none: Today is complete without it.
 */
export function LabGoOn() {
  const lab = useLabAtHand().data?.lab ?? null;
  const id = useId();
  if (lab === null) return null;
  const done = lab.done ?? 0;
  return (
    <Box id={id} title="A lab you began" flush>
      <div className="vk-row">
        <div className="td-name">
          <b data-content lang={langOf(lab.textLanguage)}>
            {lab.title}
          </b>
          <div className="td-tags">
            <span>{`${done} of ${lab.activities} activities done`}</span>
          </div>
          <Bar done={done} of={lab.activities} className="td-lab-bar" />
        </div>
        <ScreenLink to={labPath(lab.slug)} className="ln-btn" label={`Continue: ${lab.title}`}>
          Continue
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
      </div>
    </Box>
  );
}
