import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Play, Trash2 } from "lucide-react";
import { Ask, Box, Btn, day, dayTime, Note, Tag, useAct, useHire, wordsOf, type TagTone } from "./hire-kit.tsx";

/** An application's interview recordings (row 106, lane L6): who may see which is the server's to say. */

interface Recording {
  readonly id: string;
  readonly interviewId: string;
  readonly status: "going" | "saving" | "ready" | "failed";
  readonly startedAt: string;
  readonly keptUntil: string;
  readonly bytes: number;
}
const STATUS: Readonly<Record<Recording["status"], readonly [string, TagTone]>> = { going: ["Recording now", "bad"], saving: ["Being saved", "info"], ready: ["Ready", "ok"], failed: ["Could not be kept", "plain"] };

/** Nothing is drawn while there are none: most jobs do not record. */
export function Recordings({ applicationId }: { applicationId: string }) {
  const { client, can } = useHire();
  const query = useQuery({
    queryKey: ["hire", "recordings", applicationId],
    queryFn: async () => (await client.request<{ recordings: readonly Recording[] }>(`/hire/applications/${encodeURIComponent(applicationId)}/recordings`)).recordings,
    refetchInterval: (q) => (q.state.data?.some((r) => r.status === "going" || r.status === "saving") === true ? 30_000 : false),
  });
  const [watching, setWatching] = useState<{ readonly of: Recording; readonly src: string } | null>(null);
  const [erasing, setErasing] = useState<Recording | null>(null);
  const watch = useAct(async (of: Recording) => ({ of, src: `/api${(await client.request<{ path: string }>(`/hire/recordings/${encodeURIComponent(of.id)}/watch`, { method: "POST" })).path}` }), { then: setWatching });
  const erase = useAct((of: Recording) => client.request(`/hire/recordings/${encodeURIComponent(of.id)}`, { method: "DELETE" }), {
    said: "Deleted",
    quiet: true,
    then: (_, of) => {
      setErasing(null);
      setWatching((w) => (w?.of.id === of.id ? null : w));
    },
  });
  if (query.data === undefined) return query.error == null ? null : <Note tone="bad">Recordings could not be read. {wordsOf(query.error)}</Note>;
  if (query.data.length === 0) return null;
  return (
    <Box title="Recordings" sub="Each time one is opened is written down. The candidate can have them deleted">
      {watching === null ? null : (
        <div className="hr-pad">
          {/* The address holds for ten minutes; the player asks piece by piece. */}
          <video key={watching.src} className="hd-video" controls autoPlay src={watching.src} aria-label={`Interview of ${dayTime(watching.of.startedAt)}`} onError={() => setWatching(null)} />
        </div>
      )}
      <ul className="hr-lines">
        {query.data.map((r) => (
          <li key={r.id} className="hd-row">
            <div className="hr-grow">
              <b>{dayTime(r.startedAt)}</b>
              <p>
                {r.bytes === 0 ? "" : `${Math.max(1, Math.round(r.bytes / 1_048_576))} MB. `}Kept until {day(r.keptUntil)}
              </p>
            </div>
            <Tag tone={STATUS[r.status][1]}>{STATUS[r.status][0]}</Tag>
            {r.status === "ready" ? (
              <Btn small icon={Play} busy={watch.isPending && watch.variables.id === r.id} aria-label={`Watch the interview of ${dayTime(r.startedAt)}`} onClick={() => watch.mutate(r)}>
                Watch
              </Btn>
            ) : null}
            {can("hire:decide") && (r.status === "ready" || r.status === "failed") ? (
              <Btn small kind="danger" icon={Trash2} aria-label={`Delete the recording of ${dayTime(r.startedAt)}`} onClick={() => setErasing(r)}>
                Delete
              </Btn>
            ) : null}
          </li>
        ))}
      </ul>
      {erasing === null ? null : (
        <Ask
          title="Delete this recording?"
          onClose={() => {
            setErasing(null);
            erase.reset();
          }}
          foot={
            <>
              <span className="hr-grow" />
              <Btn onClick={() => setErasing(null)}>Cancel</Btn>
              <Btn kind="danger" busy={erase.isPending} onClick={() => erase.mutate(erasing)}>
                Delete
              </Btn>
            </>
          }
        >
          <p className="hr-sub">The interview of {dayTime(erasing.startedAt)}. It cannot be brought back. The scorecards stay.</p>
          {erase.error === null ? null : <Note tone="bad">{wordsOf(erase.error)}</Note>}
        </Ask>
      )}
    </Box>
  );
}
