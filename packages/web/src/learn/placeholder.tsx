import { Empty } from "@parikshaa/brand/kit";
import { ScreenLink, useLearn } from "./context.tsx";
import { PageHead } from "./page-head.tsx";
import { screenById } from "./screens.ts";
import { T } from "./text.ts";

/** Our drawing for a screen that has one. */
const PICTURES: Readonly<Record<string, string>> = { daily: "flame", build: "design", interview: "judge", "ai-track": "chat", "ai-drill": "search", pramaan: "medal", jobs: "bag", community: "chat" };

/** A screen that is on but not built yet: its name, what it will hold, and the way back to today. */
export function Placeholder({ id }: { readonly id: string }) {
  const { t } = useLearn();
  const screen = screenById(id);
  if (screen === undefined) return null;
  return (
    <div>
      <PageHead title={t(screen.title)} tone={screen.tone ?? "blue"} {...(PICTURES[id] === undefined ? {} : { picture: PICTURES[id] })} />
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
