import { Empty } from "@parikshaa/brand/kit";
import { ScreenLink, useLearn } from "./context.tsx";
import { LEARN_GROUPS, screenById } from "./screens.ts";
import { T } from "./text.ts";

/** A screen that is on but not built yet: its name, what it will hold, and the way back to today. */
export function Placeholder({ id }: { readonly id: string }) {
  const { t } = useLearn();
  const screen = screenById(id);
  if (screen === undefined) return null;
  const group = LEARN_GROUPS.find((g) => g.id === screen.group);
  return (
    <div className="ln-placeholder">
      {group === undefined ? null : <p className="ln-eyebrow">{t(group.name)}</p>}
      <h1 className="ln-page-h1">{t(screen.title)}</h1>
      <Empty
        icon={<screen.icon />}
        title={t(screen.desc)}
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
