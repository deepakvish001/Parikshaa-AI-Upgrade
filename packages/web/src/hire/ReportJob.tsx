import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import type { ReportReason } from "./client.ts";
import { useHire } from "./context.tsx";
import { Area, Ask, Button, Choices, Note, Refused } from "./kit.tsx";

const REASONS: readonly (readonly [ReportReason, string])[] = [
  ["asks_for_money", "They asked for money"],
  ["not_real", "The company is not real"],
  ["not_as_said", "The job is not what it says"],
  ["offensive", "It is offensive or unfair"],
  ["other", "Something else"],
];

/** "Report this job" (§10 B41): anyone's, read by Parikshaa alone. */
export function ReportJob({ company, code }: { readonly company: string; readonly code: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size="s" icon="flag" onClick={() => setOpen(true)}>
        Report this job
      </Button>
      {open ? <Report company={company} code={code} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function Report({ company, code, onClose }: { readonly company: string; readonly code: string; readonly onClose: () => void }) {
  const { client } = useHire();
  const [reason, setReason] = useState<ReportReason>("asks_for_money");
  const [note, setNote] = useState("");
  const send = useMutation({ mutationFn: () => client.report(company, code, reason, note.trim()) });
  if (send.isSuccess)
    return (
      <Ask title="Report this job" onClose={onClose} foot={<Button look="primary" autoFocus onClick={onClose}>Close</Button>}>
        <Note tone="good">Thank you. A person at Parikshaa reads this. The company is not told that anyone wrote.</Note>
      </Ask>
    );
  return (
    <Ask
      title="Report this job"
      onClose={onClose}
      busy={send.isPending}
      foot={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button look="primary" busy={send.isPending} onClick={() => send.mutate()}>
            Send report
          </Button>
        </>
      }
    >
      <Choices asList legend="What is wrong with this job?" options={REASONS} value={reason} onValue={(next) => setReason(next as ReportReason)} />
      <Area label="What happened? (optional)" rows={3} maxLength={1000} value={note} onValue={setNote} hint="A phone number, a payment link or what they wrote helps us most." />
      {send.isError ? <Refused error={send.error} /> : null}
    </Ask>
  );
}
