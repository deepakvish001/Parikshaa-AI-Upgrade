import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Box, Btn, Field, Foot, Head, Note, Read, Switch, useAct, useHire, wordsOf } from "./hire-kit.tsx";

/** How long applications are kept (HIRE-V2 §10 S9), and one's own morning mail (P13). */
export default function HireSettings() {
  const { api, can } = useHire();
  const settings = useQuery({ queryKey: ["hire", "settings"], queryFn: () => api.settings() });
  const mail = useQuery({ queryKey: ["hire", "morning-mail"], queryFn: () => api.morningMail() });
  const setMail = useAct((on: boolean) => api.setMorningMail(on), { said: (on) => (on ? "The morning mail is on." : "The morning mail is off.") });
  return (
    <div className="hr-page hr-narrow">
      <Head title="Settings" />
      <Read query={mail} what="Loading your settings">
        {(on) => (
          <Box title="For you">
            <div className="hr-pad">
              <Switch label="Morning mail" hint="At nine, India time, on days when something in your jobs waits for you. It names no applicant." on={setMail.isPending ? setMail.variables : on} disabled={setMail.isPending} onSet={(next) => setMail.mutate(next)} />
            </div>
          </Box>
        )}
      </Read>
      <Read query={settings} what="Loading the company's settings">
        {(s) => <Keep key={`${s.keepDays}/${s.ownKeepDays}`} days={s.keepDays} own={s.ownKeepDays} mayChange={can("hire:manage")} />}
      </Read>
    </div>
  );
}

function Keep({ days, own, mayChange }: { days: number; own: number | null; mayChange: boolean }) {
  const { api } = useHire();
  const [text, setText] = useState(String(days));
  const save = useAct((keep: number | null) => api.saveSettings(keep), { said: "Saved.", quiet: true });
  const next = Number(text);
  const fine = /^\d+$/.test(text.trim());
  return (
    <Box title="For the company" sub="How long an application is kept once it is decided">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (fine) save.mutate(next);
        }}
      >
        <div className="hr-pad hr-stack">
          <Field label="Days" inputMode="numeric" value={text} onText={setText} disabled={!mayChange} hint="Then the resume, the answers and the contact details are erased. Someone hired stays, by name, with their offer." />
          <Note>A shorter time holds for everyone. A longer one holds only for those who apply from now on, as the others were told less.</Note>
          {save.error === null ? null : <Note tone="bad">{wordsOf(save.error)}</Note>}
        </div>
        {mayChange ? (
          <Foot>
            {own === null ? <p className="hr-mut hr-sm">Follows your privacy settings.</p> : (
              <Btn disabled={save.isPending} onClick={() => save.mutate(null)}>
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
    </Box>
  );
}
