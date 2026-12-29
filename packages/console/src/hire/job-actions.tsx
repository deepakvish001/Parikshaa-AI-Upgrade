import { useState } from "react";
import { Archive, Copy, Link2, Pause, Pencil, Play, Send, Trash2 } from "lucide-react";
import { useToast } from "@parikshaa/brand/ui";
import { RowMenu } from "../components/kit.tsx";
import type { Job, JobStatus } from "./hire-api.ts";
import { Ask, Btn, careersUrl, Check, IconBtn, jobUrl, LinkBox, Note, plural, useAct, useCopy, useHire, wordsOf } from "./hire-kit.tsx";
import { LINK_TAGS } from "./hire-words.ts";

/** What is done with a whole job: its link shared, opened, paused, copied, closed, deleted. In the jobs list and on the job's page. */

export interface JobRef {
  readonly id: string;
  readonly title: string;
  readonly status: JobStatus;
  readonly publicCode: string | null;
  /** In progress now: closing the job can tell them. */
  readonly active: number;
  readonly applicants: number;
}

/** Said once a job is opened: or that Parikshaa reads it first, in the server's words. */
export const opened = (job: Pick<Job, "status" | "heldReason">): string => (job.status === "held" ? (job.heldReason ?? "Parikshaa reads this job before it opens.") : "Live. The link is ready to share.");

const shareable = (job: JobRef, company: string | undefined): boolean => job.publicCode !== null && company !== undefined && company !== "";
export function ShareButton({ job, icon = false }: { job: JobRef; icon?: boolean }) {
  const [open, setOpen] = useState(false);
  const { me } = useHire();
  if (!shareable(job, me.organisation.publicId)) return null;
  return (
    <>
      {icon ? (
        <IconBtn className="hr-o3" label={`Share the link to ${job.title}`} icon={Link2} onClick={() => setOpen(true)} />
      ) : (
        <Btn icon={Link2} onClick={() => setOpen(true)}>
          Copy link
        </Btn>
      )}
      {open ? <ShareJob job={job} onClose={() => setOpen(false)} /> : null}
    </>
  );
}
function ShareJob({ job, onClose }: { job: JobRef; onClose: () => void }) {
  const { me } = useHire();
  const company = me.organisation.publicId ?? "";
  const code = job.publicCode ?? "";
  return (
    <Ask title={`Share ${job.title}`} onClose={onClose}>
      {job.status === "open" ? null : <Note tone="warn">This job is not taking applications now. The link works again once it is open.</Note>}
      <LinkBox url={jobUrl(company, code)} label="Copy the link" />
      <div className="hr-stack hr-tight">
        <p className="hr-sub">Or a link for each place you post it. You then see where each applicant came from.</p>
        <TagLinks company={company} code={code} />
      </div>
      <p className="hr-mut hr-sm">
        All your open jobs: <span className="hr-break">{careersUrl(company).replace(/^https?:\/\//, "")}</span>
      </p>
    </Ask>
  );
}
function TagLinks({ company, code }: { company: string; code: string }) {
  const copy = useCopy();
  return (
    <div className="hr-pills">
      {LINK_TAGS.map(([tag, name]) => (
        <Btn key={tag} small icon={Copy} aria-label={`Copy the link for ${name}`} onClick={() => copy(jobUrl(company, code, tag), `Link for ${name} copied`)}>
          {name}
        </Btn>
      ))}
    </div>
  );
}

type Asking = "share" | "close" | "delete" | null;
/** Everything else behind "⋯". `onGone`: the job was deleted, or its copy opened. */
export function JobMenu({ job, onGone }: { job: JobRef; onGone?: () => void }) {
  const { api, can, go, me } = useHire();
  const toast = useToast();
  const [asking, setAsking] = useState<Asking>(null);
  const publish = useAct(() => api.jobStep(job.id, "publish"), { then: (j) => toast(opened(j), j.status === "held" ? "info" : "success") });
  const pause = useAct(() => api.jobStep(job.id, "pause"), { said: "Paused. The page says so until you open it again." });
  const copy = useAct(() => api.jobStep(job.id, "duplicate"), { said: "Copied as a new draft.", then: (j) => go({ page: "edit", jobId: j.id }) });
  const { status } = job;
  const share = shareable(job, me.organisation.publicId) && { label: "Share the link", icon: <Link2 />, onSelect: () => setAsking("share") };
  const manage = can("hire:manage");
  return (
    <>
      <RowMenu
        of={job.title}
        items={[
          share,
          ...(!manage ? [] : [
          status !== "closed" && { label: "Change the job", icon: <Pencil />, onSelect: () => go({ page: "edit", jobId: job.id }) },
          (status === "draft" || status === "paused" || status === "closed") && { label: status === "draft" ? "Publish" : "Open again", icon: status === "draft" ? <Send /> : <Play />, onSelect: () => publish.mutate(undefined) },
          status === "open" && { label: "Pause", icon: <Pause />, onSelect: () => pause.mutate(undefined) },
          { label: "Copy as a new job", icon: <Copy />, onSelect: () => copy.mutate(undefined) },
          (status === "open" || status === "paused" || status === "held") && { label: "Close the job", icon: <Archive />, danger: true, onSelect: () => setAsking("close") },
          status === "draft" && job.applicants === 0 && { label: "Delete the draft", icon: <Trash2 />, danger: true, onSelect: () => setAsking("delete") },
          ]),
        ]}
      />
      {asking === "share" ? <ShareJob job={job} onClose={() => setAsking(null)} /> : null}
      {asking === "close" ? <CloseJob job={job} onDone={() => setAsking(null)} /> : null}
      {asking === "delete" ? (
        <DeleteDraft
          job={job}
          onCancel={() => setAsking(null)}
          onDone={() => {
            setAsking(null);
            onGone?.();
          }}
        />
      ) : null}
    </>
  );
}

function CloseJob({ job, onDone }: { job: JobRef; onDone: () => void }) {
  const { api, can } = useHire();
  const mayTell = job.active > 0 && can("hire:decide");
  const [rest, setRest] = useState(mayTell);
  const [mail, setMail] = useState(true);
  const toast = useToast();
  const close = useAct(
    async () => {
      if (!rest) {
        await api.jobStep(job.id, "close");
        return "Closed. Nobody new can apply.";
      }
      const { rejected, offered } = await api.closeAndTell(job.id, mail);
      return `Closed. ${plural(rejected, "application")} ended.${mail && rejected > 0 ? " The mails wait 24 hours." : ""}${offered > 0 ? ` ${plural(offered, "offer")} still ${offered === 1 ? "stands" : "stand"}.` : ""}`;
    },
    {
      quiet: true,
      then: (said) => {
        toast(said, "success");
        onDone();
      },
    },
  );
  return (
    <Ask
      title={`Close ${job.title}?`}
      onClose={onDone}
      foot={
        <>
          <span className="hr-grow" />
          <Btn onClick={onDone}>Cancel</Btn>
          <Btn kind="danger" busy={close.isPending} onClick={() => close.mutate(undefined)}>
            {rest ? "Close and tell the rest" : "Close the job"}
          </Btn>
        </>
      }
    >
      <p className="hr-sub">Nobody new can apply. {job.active === 0 ? "" : `${plural(job.active, "person", "people")} ${job.active === 1 ? "is" : "are"} still in progress.`}</p>
      {mayTell ? (
        <div className="hr-stack hr-tight">
          <Check checked={rest} onCheck={setRest} hint="Anyone with an offer waiting or accepted stays.">
            End their applications too, as seats are full
          </Check>
          <Check checked={rest && mail} disabled={!rest} onCheck={setMail} hint="It goes 24 hours later. Bring someone back before then and theirs is not sent.">
            Send each a kind mail
          </Check>
        </div>
      ) : null}
      {close.error === null ? null : <Note tone="bad">{wordsOf(close.error)}</Note>}
    </Ask>
  );
}

function DeleteDraft({ job, onCancel, onDone }: { job: JobRef; onCancel: () => void; onDone: () => void }) {
  const { api } = useHire();
  const remove = useAct(() => api.deleteJob(job.id), { said: "Draft deleted.", then: onDone, quiet: true });
  return (
    <Ask
      title={`Delete ${job.title}?`}
      onClose={onCancel}
      foot={
        <>
          <span className="hr-grow" />
          <Btn onClick={onCancel}>Keep it</Btn>
          <Btn kind="danger" busy={remove.isPending} onClick={() => remove.mutate(undefined)}>
            Delete the draft
          </Btn>
        </>
      }
    >
      <p className="hr-sub">Its description, rounds and questions go with it. This cannot be undone.</p>
      {remove.error === null ? null : <Note tone="bad">{wordsOf(remove.error)}</Note>}
    </Ask>
  );
}
