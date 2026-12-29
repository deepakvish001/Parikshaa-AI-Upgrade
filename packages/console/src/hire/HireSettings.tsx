import { lazy, Suspense, useRef, useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import type { CompanySaid, HireSettings as Settings } from "./hire-api.ts";
import { careersUrl } from "./hire-links.ts";
import { Area, Ask, Box, Btn, day, Face, Field, Foot, Head, LinkBox, Loading, Note, plural, Read, Switch, useAct, useHire, wordsOf } from "./hire-kit.tsx";

const CompanyPlace = lazy(() => import("./company-place.tsx"));

/** The company's page, mails and what is kept (the mock's c-settings, HIRE-V2 §10 S9), and one's own morning mail (P13). */
export default function HireSettings() {
  const { api, can } = useHire();
  const settings = useQuery({ queryKey: ["hire", "settings"], queryFn: () => api.settings() });
  const mail = useQuery({ queryKey: ["hire", "morning-mail"], queryFn: () => api.morningMail() });
  const setMail = useAct((on: boolean) => api.setMorningMail(on), { said: (on) => (on ? "The morning mail is on." : "The morning mail is off.") });
  return (
    <div className="hr-page">
      <Head title="Settings" />
      <Read query={settings} what="Loading the company's settings">
        {(s) => (
          <div className="hr-half">
            <div className="hr-stack hr-stack-l">
              <Page key={`${s.company.line}/${s.company.logoAt}`} said={s.company} mayChange={can("hire:manage")} />
              <Suspense fallback={<Loading what="Loading where the company is" />}>
                <CompanyPlace />
              </Suspense>
              <Mails key={`${s.company.replyTo}/${s.company.rejectionLine}`} said={s.company} mayChange={can("hire:manage")} />
            </div>
            <div className="hr-stack hr-stack-l">
              <Keep key={`${s.keepDays}/${s.ownKeepDays}`} days={s.keepDays} own={s.ownKeepDays} mayChange={can("hire:manage")} />
              <Videos key={String(s.company.videoDays)} said={s.company} mayChange={can("hire:manage")} />
              <Read query={mail} what="Loading your settings">
                {(on) => (
                  <Box title="For you">
                    <div className="hr-pad">
                      <Switch label="Morning mail" hint="At nine, India time, on days when something in your jobs waits for you. It names no applicant." on={setMail.isPending ? setMail.variables : on} disabled={setMail.isPending} onSet={(next) => setMail.mutate(next)} />
                    </div>
                  </Box>
                )}
              </Read>
            </div>
          </div>
        )}
      </Read>
    </div>
  );
}

/** One form of the company's words: what it changes is sent with the rest as it stands. */
function Said({ title, sub, changed, mayChange, children }: { title: string; sub?: string; changed: CompanySaid | null; mayChange: boolean; children: ReactNode }) {
  const { api } = useHire();
  const save = useAct((said: CompanySaid) => api.saveCompany(said), { said: "Saved.", quiet: true });
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (changed !== null) save.mutate(changed);
      }}
    >
      <Box title={title} sub={sub}>
        <div className="hr-pad hr-stack">
          {children}
          {save.error === null ? null : <Note tone="bad">{wordsOf(save.error)}</Note>}
        </div>
        {mayChange ? (
          <Foot>
            <span className="hr-grow" />
            <Btn type="submit" kind="main" busy={save.isPending} disabled={changed === null}>
              Save
            </Btn>
          </Foot>
        ) : null}
      </Box>
    </form>
  );
}
interface Part {
  readonly said: Settings["company"];
  readonly mayChange: boolean;
}

function Page({ said, mayChange }: Part) {
  const { me } = useHire();
  const [line, setLine] = useState(said.line);
  const { name, publicId } = me.organisation;
  return (
    <Said title="Your page" sub="What candidates see of you. Your logo and line show once Parikshaa has verified your company" changed={line.trim() === said.line ? null : { ...said, line }} mayChange={mayChange}>
      <Logo at={said.logoAt} mayChange={mayChange} />
      <Field label="Company name" value={name} readOnly />
      {publicId === undefined || publicId === "" ? null : <LinkBox url={careersUrl(publicId)} label="Copy the link to your page" />}
      <Area label="One line for candidates" rows={2} maxLength={200} value={line} disabled={!mayChange} onText={setLine} />
    </Said>
  );
}

const PICTURES = "image/png,image/jpeg,image/webp";
function Logo({ at, mayChange }: { at: string | null; mayChange: boolean }) {
  const { api, me } = useHire();
  const [shown, setShown] = useState(true);
  const file = useRef<HTMLInputElement>(null);
  const save = useAct(
    async (picture: File | null) => {
      if (picture === null) return api.setLogo(null);
      const bytes = new Uint8Array(await picture.arrayBuffer());
      let binary = "";
      for (const b of bytes) binary += String.fromCharCode(b);
      return api.setLogo(btoa(binary));
    },
    { said: (_, picture) => (picture === null ? "Logo taken away." : "Logo saved."), quiet: true },
  );
  return (
    <div className="hr-stack hr-tight">
      <div className="hr-row hr-wrap">
        <div className="hr-row hr-logo-at">
        {at === null || !shown ? (
          <Face big name={me.organisation.name} />
        ) : (
          // Its public address: it answers once the company is verified, and until then the letter stands.
          <img className="hr-logo" src={`/api/hire/public/careers/${encodeURIComponent(me.organisation.publicId ?? "")}/logo?v=${Date.parse(at)}`} alt="Your logo" onError={() => setShown(false)} />
        )}
        <div className="hr-grow">
          <b>Logo</b>
          <p className="hr-mut hr-sm">{at === null ? "Square, at least 256 px, under 100 KB" : shown ? "On your page and your jobs" : `Saved ${day(at)}. It shows once your company is verified`}</p>
        </div>
        </div>
        {!mayChange ? null : (
          <>
            {at === null ? null : (
              <Btn small disabled={save.isPending} onClick={() => save.mutate(null)}>
                Remove
              </Btn>
            )}
            <Btn small busy={save.isPending} onClick={() => file.current?.click()}>
              {at === null ? "Add" : "Change"}
            </Btn>
            <input
              ref={file}
              type="file"
              className="visually-hidden"
              tabIndex={-1}
              accept={PICTURES}
              aria-label="Logo picture"
              onChange={(e) => {
                const picture = e.target.files?.[0];
                e.target.value = "";
                if (picture !== undefined) save.mutate(picture);
              }}
            />
          </>
        )}
      </div>
      {save.error === null ? null : <Note tone="bad">{wordsOf(save.error)}</Note>}
    </div>
  );
}

function Mails({ said, mayChange }: Part) {
  const [replyTo, setReplyTo] = useState(said.replyTo ?? "");
  const [rejectionLine, setLine] = useState(said.rejectionLine);
  const next = { ...said, replyTo: replyTo.trim() === "" ? null : replyTo.trim(), rejectionLine };
  const same = next.replyTo === said.replyTo && rejectionLine.trim() === said.rejectionLine;
  return (
    <Said title="Mail" sub="For every job that says nothing of its own" changed={same ? null : next} mayChange={mayChange}>
      <Field label="Replies go to" type="email" value={replyTo} maxLength={200} disabled={!mayChange} onText={setReplyTo} />
      <Area label='One line in the "not moving on" mail' rows={2} maxLength={500} value={rejectionLine} disabled={!mayChange} hint="Polite, and never a reason" onText={setLine} />
    </Said>
  );
}

function Videos({ said, mayChange }: Part) {
  const [text, setText] = useState(String(said.videoDays ?? 30));
  const next = Number(text);
  const fine = /^\d+$/.test(text.trim()) && next >= 1 && next <= 180;
  return (
    <Said title="Recorded interviews" sub="How long they are kept, for jobs that do not say" changed={!fine || next === (said.videoDays ?? 30) ? null : { ...said, videoDays: next }} mayChange={mayChange}>
      <Field label="Days a recording is kept" inputMode="numeric" value={text} disabled={!mayChange} hint="1 to 180. Candidates read it before they agree to be recorded, and what they were told holds." onText={setText} />
    </Said>
  );
}

function Keep({ days, own, mayChange }: { days: number; own: number | null; mayChange: boolean }) {
  const { api } = useHire();
  const [text, setText] = useState(String(days));
  // Undefined: nothing is asked. A shorter time erases old applications at once, and the privacy settings may be shorter.
  const [sure, setSure] = useState<number | null | undefined>(undefined);
  const save = useAct((keep: number | null) => api.saveSettings(keep), { said: "Saved.", quiet: true, then: () => setSure(undefined) });
  const next = Number(text);
  const fine = /^\d+$/.test(text.trim());
  return (
    <Box title="Applications" sub="How long one is kept once it is decided">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!fine || next === days) return;
          if (next < days) setSure(next);
          else save.mutate(next);
        }}
      >
        <div className="hr-pad hr-stack">
          <Field label="Days" inputMode="numeric" value={text} onText={setText} disabled={!mayChange} hint="Then the resume, the answers and the contact details are erased. Someone hired stays, by name, with their offer." />
          <Note>A shorter time holds for everyone. A longer one holds only for those who apply from now on, as the others were told less.</Note>
          {save.error === null || sure !== undefined ? null : <Note tone="bad">{wordsOf(save.error)}</Note>}
        </div>
        {mayChange ? (
          <Foot>
            {own === null ? <p className="hr-mut hr-sm">Follows your privacy settings.</p> : (
              <Btn disabled={save.isPending} onClick={() => setSure(null)}>
                Follow the privacy settings
              </Btn>
            )}
            <span className="hr-grow" />
            <Btn type="submit" kind="main" busy={save.isPending} disabled={!fine || next === days}>
              Save
            </Btn>
          </Foot>
        ) : null}
      </form>
      {sure === undefined ? null : (
        <Ask
          title={sure === null ? "Follow the privacy settings?" : `Keep applications for ${plural(sure, "day")}?`}
          onClose={() => {
            setSure(undefined);
            save.reset();
          }}
          foot={
            <>
              <span className="hr-grow" />
              <Btn onClick={() => setSure(undefined)}>Cancel</Btn>
              <Btn kind="danger" busy={save.isPending} onClick={() => save.mutate(sure)}>
                {sure === null ? "Follow them" : "Shorten it"}
              </Btn>
            </>
          }
        >
          <p className="hr-sub">{sure === null ? "If they say a shorter time, it" : "It"} holds for old applications too: those decided longer ago are erased, resumes and answers with them. That cannot be undone.</p>
          {save.error === null ? null : <Note tone="bad">{wordsOf(save.error)}</Note>}
        </Ask>
      )}
    </Box>
  );
}
