import { Empty } from "@parikshaa/brand/kit";
import { ScreenLink, useLearn } from "./context.tsx";
import { LEARN_GROUPS, screenById } from "./screens.ts";
import { T } from "./text.ts";

const ROADMAP = screenById("roadmap")!;

/**
 * Roadmaps (`roadmap`, and `roadmap/<hub>` for one hub): TP1 S0c's stub, the placeholder the shell showed before.
 * Lane L2a builds the hub here (tabs per roadmap, the step timeline and its cards, from `GET catalog/hubs/:hub`).
 * `hub` is null on the bare address (the catalog's first hub).
 */
export function Hub({ hub }: { readonly hub: string | null }) {
  const { t } = useLearn();
  const group = LEARN_GROUPS.find((g) => g.id === ROADMAP.group);
  return (
    <div className="ln-placeholder" data-hub={hub ?? undefined}>
      {group === undefined ? null : <p className="ln-eyebrow">{t(group.name)}</p>}
      <h1 className="ln-page-h1">{t(ROADMAP.title)}</h1>
      <Empty
        icon={<ROADMAP.icon />}
        title={t(ROADMAP.desc)}
        body={t(T.opensSoon)}
        action={
          <ScreenLink to="aaj" className="ln-btn ln-btn-ghost">
            {t(T.toToday)}
          </ScreenLink>
        }
      />
    </div>
  );
}
