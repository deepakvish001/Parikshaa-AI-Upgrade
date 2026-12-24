import { NOTICE_KINDS, NOTICES_PER_DAY, type LearnConfig, type NoticeKind, type NoticeSettings } from "@parikshaa/core/browser";

/** What Learn may tell a learner of by e-mail and in their browser (core learn-notices.ts): a switch for each kind, and the day's limit. */
const WORDS: Readonly<Record<NoticeKind, readonly [name: string, what: string]>> = {
  help: ["Answers from the help desk", "A reply on a learner's report, or its new status. Never a private note. On for a learner until they turn it off."],
  replies: ["Replies in discussions", "Someone replied in a discussion the learner wrote in. Only while Discussion is on, and only to those who turn it on."],
  decisions: ["Moderators' decisions", "Their post was hidden or shown again, or their write-up, story or solution was decided. Only to those who turn it on."],
  editorials: ["Contest editorials", "The problems of a contest they took are out. Only to those who turn it on."],
};

export function LearnNotices({ draft, setDraft }: { readonly draft: LearnConfig; readonly setDraft: (next: LearnConfig) => void }) {
  const { notices } = draft;
  const set = (change: Partial<NoticeSettings>) => setDraft({ ...draft, notices: { ...notices, ...change } });
  return (
    <section className="card" aria-label="Messages to learners">
      <div className="bar">
        <strong>Messages to learners</strong>
        <span className="pill">{NOTICE_KINDS.filter((k) => notices[k]).length} on</span>
      </div>
      <p className="notice">
        Beside the daily reminder. Each goes by e-mail to a confirmed address, and to the browsers where the learner allowed notifications; what comes within a
        few minutes goes as one message. Nothing goes for what they have read already. Learners choose their own under Account, Preferences. E-mail needs the
        server's mail settings, and notifications its push keys.
      </p>
      {NOTICE_KINDS.map((kind) => (
        <div key={kind} className="field">
          <label className="check">
            <input type="checkbox" checked={notices[kind]} aria-describedby={`notice-${kind}`} onChange={(e) => set({ [kind]: e.target.checked })} /> {WORDS[kind][0]}
          </label>
          <p className="notice" id={`notice-${kind}`}>
            {WORDS[kind][1]}
          </p>
        </div>
      ))}
      <label>
        Most messages a learner gets in a day
        <input
          type="number"
          min={NOTICES_PER_DAY.min}
          max={NOTICES_PER_DAY.max}
          step={1}
          value={Number.isNaN(notices.perDay) ? "" : notices.perDay}
          onChange={(e) => set({ perDay: e.target.value.trim() === "" ? Number.NaN : Number(e.target.value) })}
        />
      </label>
    </section>
  );
}
