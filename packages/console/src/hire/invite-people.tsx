import { useState } from "react";
import { DropZone } from "../components/kit.tsx";
import type { ImportReport } from "./hire-api.ts";
import { Ask, Btn, Field, Note, plural, Seg, useAct, useHire, wordsOf } from "./hire-kit.tsx";

/** Asking people to apply (HIRE-V2 §10 P11): one by name and address, or a list, checked before anyone is written to. */
export function InvitePeople({ jobId, onClose }: { jobId: string; onClose: () => void }) {
  const [how, setHow] = useState<"one" | "list">("one");
  return how === "one" ? <One jobId={jobId} how={<How how={how} onHow={setHow} />} onClose={onClose} /> : <List jobId={jobId} how={<How how={how} onHow={setHow} />} onClose={onClose} />;
}
function How({ how, onHow }: { how: "one" | "list"; onHow: (how: "one" | "list") => void }) {
  return (
    <div>
      <Seg
        label="Who to invite"
        value={how}
        options={[
          ["one", "One person"],
          ["list", "A list"],
        ]}
        onPick={onHow}
      />
    </div>
  );
}
const TITLE = "Invite people to apply";
const SAID = { invited: "Invited. Their mail has the job's link, open for 14 days.", already_invited: "They have been invited already.", already_applied: "They have applied already." } as const;

function One({ jobId, how, onClose }: { jobId: string; how: React.ReactNode; onClose: () => void }) {
  const { api } = useHire();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const invite = useAct(() => api.invite(jobId, { name: name.trim(), email: email.trim(), ...(phone.trim() === "" ? {} : { phone: phone.trim() }) }), {
    quiet: true,
    then: ({ outcome }) => {
      if (outcome !== "invited") return;
      setName("");
      setEmail("");
      setPhone("");
    },
  });
  return (
    <Ask
      title={TITLE}
      onClose={onClose}
      onSubmit={() => invite.mutate(undefined)}
      foot={
        <>
          <span className="hr-grow" />
          <Btn onClick={onClose}>{invite.isSuccess ? "Done" : "Cancel"}</Btn>
          <Btn type="submit" kind="main" busy={invite.isPending} disabled={name.trim() === "" || email.trim() === ""}>
            Invite
          </Btn>
        </>
      }
    >
      {how}
      <Field label="Name" value={name} maxLength={200} autoComplete="off" onText={setName} />
      <Field label="Email" type="email" value={email} maxLength={200} autoComplete="off" onText={setEmail} />
      <Field label="Mobile, if you have it" type="tel" value={phone} maxLength={30} autoComplete="off" onText={setPhone} />
      <p className="hr-mut hr-sm">They read about the job, add their resume and apply like anyone else.</p>
      <div role="status">{invite.data === undefined || name !== "" ? null : <Note tone="ok">{SAID[invite.data.outcome]}</Note>}</div>
      {invite.data !== undefined && invite.data.outcome !== "invited" ? <Note tone="warn">{SAID[invite.data.outcome]}</Note> : null}
      {invite.error === null ? null : <Note tone="bad">{wordsOf(invite.error)}</Note>}
    </Ask>
  );
}

function List({ jobId, how, onClose }: { jobId: string; how: React.ReactNode; onClose: () => void }) {
  const { api } = useHire();
  const [sheet, setSheet] = useState<{ readonly name: string; readonly csv: string } | null>(null);
  const check = useAct((csv: string) => api.importPeople(jobId, csv, true), { quiet: true });
  const send = useAct((csv: string) => api.importPeople(jobId, csv, false), { quiet: true });
  const checked = check.data;
  const sent = send.data !== undefined && send.data.problems.length === 0 ? send.data : null;
  const ready = checked !== undefined && checked.problems.length === 0 && checked.ready > 0;
  const take = async (file: File) => {
    send.reset();
    const csv = await file.text();
    setSheet({ name: file.name, csv });
    check.mutate(csv);
  };
  return (
    <Ask
      title={TITLE}
      onClose={onClose}
      foot={
        <>
          <span className="hr-grow" />
          <Btn onClick={onClose}>{sent === null ? "Cancel" : "Done"}</Btn>
          {sent !== null ? null : (
            <Btn kind="main" busy={send.isPending} disabled={!ready || sheet === null} onClick={() => send.mutate(sheet!.csv)}>
              {ready ? `Invite ${plural(checked.ready, "person", "people")}` : "Invite"}
            </Btn>
          )}
        </>
      }
    >
      {how}
      {sent !== null ? (
        <div role="status">
          <Note tone="ok">{outcomeOf(sent)}</Note>
        </div>
      ) : (
        <>
          <DropZone label="Choose a CSV file" name="List of people (CSV)" accept=".csv,text/csv" chosen={sheet?.name} hint="The first row names the columns: name, email and, if you have it, phone. A thousand people at most." onFile={(f) => void take(f)} />
          <div role="status">
            {check.isPending ? <p className="hr-mut">Checking the list…</p> : ready ? <Note tone="ok">{plural(checked.ready, "person", "people")} ready. Nobody has been written to yet.</Note> : null}
          </div>
          <Problems report={checked} />
        </>
      )}
      {check.error === null ? null : <Note tone="bad">{wordsOf(check.error)}</Note>}
      {send.error === null ? null : <Note tone="bad">{wordsOf(send.error)}</Note>}
    </Ask>
  );
}
function outcomeOf(r: ImportReport): string {
  const had = r.alreadyInvited + r.alreadyApplied;
  return `${plural(r.invited, "person", "people")} invited.${had === 0 ? "" : ` ${plural(had, "person was", "people were")} here already.`}`;
}
function Problems({ report }: { report: ImportReport | undefined }) {
  if (report === undefined || report.problems.length === 0) return null;
  const shown = report.problems.slice(0, 20);
  return (
    <Note tone="bad">
      <b>Mend these and choose the file again. Nobody has been written to.</b>
      <ul className="hr-dots">
        {shown.map((p, i) => (
          <li key={i}>
            Row {p.row}: {p.message}
          </li>
        ))}
      </ul>
      {report.problems.length > shown.length ? <p>And {plural(report.problems.length - shown.length, "more row")}.</p> : null}
    </Note>
  );
}
