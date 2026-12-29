import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { HireSettings as Settings } from "./hire-api.ts";
import { Ask, Box, Btn, count, Foot, Head, Note, Pick, plural, Read, Switch, useAct, useHire, wordsOf } from "./hire-kit.tsx";

/** Hiring's settings: how long applications are kept (S9, B18), and one's own morning mail (P13, B33). */
export default function HireSettings() {
  const { api } = useHire();
  const settings = useQuery({ queryKey: ["hire", "settings"], queryFn: () => api.settings() });
  const mail = useQuery({ queryKey: ["hire", "morning-mail"], queryFn: () => api.morningMail() });
  const setMail = useAct((on: boolean) => api.setMorningMail(on), { said: (on) => (on ? "The morning mail is on" : "The morning mail is off") });
  return (
    <div className="hr-page">
      <Head title="Settings" />
      <div className="hr-half">
        <Read query={settings} what="Loading the settings">
          {(s) => <Kept key={String(s.ownKeepDays)} s={s} />}
        </Read>
        <Read query={mail} what="Loading your mail setting">
          {(on) => (
            <Box title="Your mail" sub="For you alone">
              <div className="hr-pad hr-stack">
                <Switch
                  label="Morning mail"
                  hint="At nine in the morning, only when someone in your jobs waits for the team. It names no applicant."
                  on={setMail.isPending ? setMail.variables : on}
                  disabled={setMail.isPending}
                  onSet={(next) => setMail.mutate(next)}
                />
              </div>
            </Box>
          )}
        </Read>
      </div>
    </div>
  );
}

const CHOICES = [30, 60, 90, 180, 365, 730] as const;
const long = (days: number) => (days === 365 ? "1 year" : days === 730 ? "2 years" : plural(days, "day"));

function Kept({ s }: { s: Settings }) {
  const { api, can } = useHire();
  const may = can("hire:manage");
  const now = s.ownKeepDays === null ? "" : String(s.ownKeepDays);
  const [value, setValue] = useState(now);
  const [sure, setSure] = useState(false);
  const save = useAct(() => api.saveSettings(value === "" ? null : Number(value)), { said: "Saved", quiet: true, then: () => setSure(false) });
  // Shorter holds for every application at once, and what is past it is erased. What our privacy setting says is not known here.
  const shorter = value === "" || Number(value) < s.keepDays;
  const days = [...new Set([...CHOICES, ...(s.ownKeepDays === null ? [] : [s.ownKeepDays])])].sort((a, b) => a - b);
  return (
    <Box title="What is kept, and how long">
      <div className="hr-pad hr-stack">
        <Pick
          label="Applications, after a decision"
          hint={may ? "Candidates see these days before they apply." : "Only those who manage hiring can change this."}
          value={value}
          disabled={!may}
          options={[["", s.ownKeepDays === null ? `As your privacy setting says (${long(s.keepDays)})` : "As your privacy setting says"], ...days.map((d) => [String(d), long(d)] as const)]}
          onPick={setValue}
        />
        <p className="hr-sub">Now: {count(s.keepDays)} days. A longer time holds only for those who apply from now on, as earlier candidates were told less.</p>
        {save.error === null || sure ? null : <Note tone="bad">{wordsOf(save.error)}</Note>}
      </div>
      {may ? (
        <Foot>
          <span className="hr-grow" />
          <Btn kind="main" disabled={value === now} busy={save.isPending} onClick={() => (shorter ? setSure(true) : save.mutate(undefined))}>
            Save
          </Btn>
        </Foot>
      ) : null}
      {sure ? (
        <Ask
          title={value === "" ? "Follow your privacy setting?" : `Keep applications for ${long(Number(value))}?`}
          onClose={() => setSure(false)}
          foot={
            <>
              <span className="hr-grow" />
              <Btn onClick={() => setSure(false)}>Cancel</Btn>
              <Btn kind="danger" busy={save.isPending} onClick={() => save.mutate(undefined)}>
                Save
              </Btn>
            </>
          }
        >
          <p className="hr-sub">
            {value === "" ? "If that is shorter than now, it" : "This is shorter than now. It"} holds for every application, old ones too: those decided longer ago than that are erased, resumes included. This cannot be undone.
          </p>
          {save.error === null ? null : <Note tone="bad">{wordsOf(save.error)}</Note>}
        </Ask>
      ) : null}
    </Box>
  );
}
