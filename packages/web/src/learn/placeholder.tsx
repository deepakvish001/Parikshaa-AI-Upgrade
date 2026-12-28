import { Empty } from "@parikshaa/brand/kit";
import { ScreenLink, useLearn } from "./context.tsx";
import { PageHead } from "./page-head.tsx";
import { screenById, type LearnScreen } from "./screens.ts";
import { T } from "./text.ts";

/** The top of a screen that has nothing of its own yet. */
export function ScreenHead({ screen, sub = true }: { readonly screen: LearnScreen; readonly sub?: boolean }) {
  const { t } = useLearn();
  return <PageHead title={t(screen.title)} {...(sub ? { sub: t(screen.desc) } : {})} tone={screen.tone ?? "blue"} />;
}

/** A screen that is on but not built yet: its name, what it will hold, and the way back to today. */
export function Placeholder({ id }: { readonly id: string }) {
  const { t } = useLearn();
  const screen = screenById(id);
  if (screen === undefined) return null;
  return (
    <div className="ln-placeholder">
      <ScreenHead screen={screen} />
      <Empty
        icon={<screen.icon />}
        title={t(T.soonTitle)}
        body={t(T.opensSoon)}
        headingLevel={2}
        action={
          <ScreenLink to="aaj" className="ln-btn ln-btn-ghost">
            {t(T.toToday)}
          </ScreenLink>
        }
      />
    </div>
  );
}
