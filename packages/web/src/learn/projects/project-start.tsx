import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BookOpen, Play, Send, Sparkles, Timer } from "lucide-react";
import { Dialog } from "@parikshaa/brand/ui";
import type { ProjectLanguage } from "@parikshaa/core/browser";
import { ApiError } from "../../api.ts";
import { ProjectsApi, workPath, type Page, type Run } from "../api-projects.ts";
import { toneClass } from "../box.tsx";
import { useLearn } from "../context.tsx";
import { learnKey, useLearnData, useOnline } from "../data.tsx";
import type { Tone } from "../screens.ts";
import { useTextLang } from "../text-lang.ts";
import { LANGUAGES, plural } from "./project-parts.tsx";

const TOUR_KEY = "parikshaa.learn.projects.toured";
const has = (key: string): boolean => {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
};
const keep = (key: string): void => {
  try {
    localStorage.setItem(key, "1");
  } catch {
    // A private window: asked again next time.
  }
};

/** What went wrong with a start or a step of a run, as a sentence. */
export function whyNot(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.code === "limit_reached") return "You have started 3 runs today. The next one opens tomorrow.";
    if (error.code === "email_not_verified") return "Verify your email address first: open the link we sent you.";
    if (error.code === "adult_needed") return "This site is for people who are 18 or older. Say that you are, at the top of this page.";
    if (error.status === 429) return "Too many tries in a short while. Wait a few minutes.";
    if (error.status === 404) return "This project is not open any more.";
  }
  return "That did not go through. Check your connection and try again.";
}

/** Starts a run and goes to it; the page's own button asks for its language first, in a dialog. */
export function useStart(page: Page) {
  const { go, site } = useLearn();
  const { client } = useLearnData();
  const { textLang } = useTextLang();
  const queryClient = useQueryClient();
  const [asking, setAsking] = useState(false);
  const start = useMutation({
    mutationFn: (language: ProjectLanguage) => new ProjectsApi(client, { textLang }).start(page.slug, language),
    onSuccess: (run: Run) => {
      void queryClient.invalidateQueries({ queryKey: learnKey(site, "projects") });
      go(workPath(run.id));
    },
  });
  return {
    asking,
    start,
    ask: () => setAsking(true),
    close: () => setAsking(false),
  };
}

export function StartDialog({ page, start, onClose }: { readonly page: Page; readonly start: ReturnType<typeof useStart>["start"]; readonly onClose: () => void }) {
  const online = useOnline();
  const [language, setLanguage] = useState<ProjectLanguage>(page.languages[0]!);
  const left = page.startsLeft ?? 0;
  return (
    <Dialog label={`Start ${page.title}?`} onClose={onClose} className="pr-dlg">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          start.mutate(language);
        }}
      >
        <h2 className="pr-dlg-h">Start {page.title}?</h2>
        <div className="pr-dlg-b">
          <p className={`pr-dlg-t ${toneClass("gold")}`}>
            <span className="vk-tile" aria-hidden="true">
              <Timer />
            </span>
            <span>
              <b>{page.minutes} minutes.</b> You can add 15 minutes, 3 times. The clock does not stop when you close the page.
            </span>
          </p>
          <fieldset className="pr-langs">
            <legend>Language. It cannot change later.</legend>
            {page.languages.map((l) => (
              <label key={l}>
                <input type="radio" name="language" value={l} checked={language === l} onChange={() => setLanguage(l)} />
                {LANGUAGES[l]}
              </label>
            ))}
          </fieldset>
          {start.isError ? (
            <p className="ln-notice ln-notice-error" role="alert">
              {whyNot(start.error)}
            </p>
          ) : (
            <p className="ln-faint">{left === 0 ? "You have started 3 runs today. The next one opens tomorrow." : `${left} of today's 3 runs are left.`}</p>
          )}
        </div>
        <div className="pr-dlg-f">
          <span className="ln-grow" />
          <button type="button" className="ln-btn" onClick={onClose}>
            Not now
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={start.isPending || left === 0 || !online}>
            {start.isPending ? "Starting…" : "Start"}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

const TOUR: readonly { readonly icon: typeof Play; readonly tone: Tone; readonly title: string; readonly line: string }[] = [
  { icon: BookOpen, tone: "sky", title: "Read README.md first", line: "It says what the program must do, and which files you may change. The others have a lock." },
  { icon: Play, tone: "blue", title: "Run is quick", line: "It does the checks you can see, and shows each request with its answer." },
  { icon: Send, tone: "green", title: "Submit gives points", line: "It does the hidden checks too. Submit early: a half answer has points, and your best one stays." },
];
const WITH_SAHAYAK: typeof TOUR = [...TOUR, { icon: Sparkles, tone: "violet", title: "Sahayak suggests, you decide", line: "Its changes wait for your yes or no, with a reason. The first idea is not always right." }];

/** Three or four steps over the first run a learner opens on this device; never again after that. */
export function Tour({ sahayak }: { readonly sahayak: boolean }) {
  const steps = sahayak ? WITH_SAHAYAK : TOUR;
  const [step, setStep] = useState(() => (has(TOUR_KEY) ? null : 0));
  if (step === null) return null;
  const close = () => {
    keep(TOUR_KEY);
    setStep(null);
  };
  const { icon: Icon, tone, title, line } = steps[step]!;
  const last = step === steps.length - 1;
  return (
    <Dialog label="How a project works" onClose={close} className="pr-dlg">
      <div className={`pr-dlg-b pr-tour ${toneClass(tone)}`} aria-live="polite">
        <span className="vk-tile pr-tile-l" aria-hidden="true">
          <Icon />
        </span>
        <p className="ln-faint">
          {step + 1} of {plural(steps.length, "step")}
        </p>
        <h2 className="ln-h3">{title}</h2>
        <p>{line}</p>
      </div>
      <div className="pr-dlg-f">
        {last ? null : (
          <button type="button" className="ln-btn" onClick={close}>
            Skip
          </button>
        )}
        <span className="ln-grow" />
        <button type="button" className="ln-btn ln-btn-pri" onClick={() => (last ? close() : setStep(step + 1))}>
          {last ? "Open the project" : "Next"}
        </button>
      </div>
    </Dialog>
  );
}
