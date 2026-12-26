import { Empty } from "@parikshaa/brand/kit";
import { ScreenLink, useLearn } from "./context.tsx";
import { PageHead } from "./page-head.tsx";
import { screenById, type LearnScreen } from "./screens.ts";
import { T } from "./text.ts";

/** Each screen's drawing, on its page before the page itself is built, and while its settings mark it "Soon". */
const PICTURE: Readonly<Record<string, string>> = {
  plan: "cal30",
  practice: "target",
  "study-plans": "books",
  courses: "books",
  build: "rocket",
  interview: "judge",
  contests: "cp",
  revision: "clock",
  roadmap: "signs",
  blog: "bulb",
  potd: "flame",
  achievements: "medal",
  daily: "l1",
  "core-cs": "os",
  sheet: "p75",
  sql: "sql",
  aptitude: "math",
  companies: "bag",
  experiences: "chat",
  "ai-track": "prompt",
  "ai-drill": "prompt",
  pramaan: "judge",
  jobs: "bag",
  profile: "idcard",
  lists: "lists",
  notes: "book",
  "saved-code": "code",
  reports: "chat",
  posts: "chat",
  community: "chat",
  "hall-of-fame": "podium",
  pricing: "lock",
  referral: "chat",
  ide: "window",
  account: "gear",
  help: "chat",
};

/** The top of a screen that has nothing of its own yet. */
export function ScreenHead({ screen, sub = true }: { readonly screen: LearnScreen; readonly sub?: boolean }) {
  const { t } = useLearn();
  const picture = PICTURE[screen.id];
  return <PageHead title={t(screen.title)} {...(sub ? { sub: t(screen.desc) } : {})} tone={screen.tone ?? "blue"} {...(picture === undefined ? {} : { picture })} />;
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
