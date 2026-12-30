import { useId, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FlaskConical } from "lucide-react";
import { Gate } from "./content-kit.tsx";
import { Problems, Read, useSave } from "./engage-kit.tsx";
import { EmptyState } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";

/**
 * Learn's labs (docs/learn/DATA-LABS.md; api learn-labs-routes.ts): which are on learners' list, and how each is used.
 * They come with the content (content/labs, or a bulk upload); here one is taken off the list or put back.
 */
interface LabRow {
  readonly slug: string;
  readonly title: string;
  readonly subject: string;
  readonly level: string;
  readonly minutes: number;
  readonly activities: number;
  readonly version: number;
  readonly published: boolean;
  readonly learners: number;
  readonly finished: number;
}
interface ActivityRow {
  readonly id: string;
  readonly title: string;
  readonly tried: number;
  readonly right: number;
  readonly hinted: number;
  readonly helped: number;
  readonly tries: number | null;
  readonly stopped: number;
}
const AT = "/practice-admin/labs";
const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

/** How learners fare in each activity: one that many stop at is too hard, or badly asked. */
function Stops({ client, lab }: { readonly client: LaneTabProps["client"]; readonly lab: LabRow }) {
  const query = useQuery({ queryKey: ["engage", "labs", lab.slug], queryFn: async () => (await client.request<{ activities: readonly ActivityRow[] }>(`${AT}/${encodeURIComponent(lab.slug)}`)).activities });
  return (
    <Read query={query} label="activities">
      {(activities) => (
        <div className="scroll" role="region" aria-label={`Activities of ${lab.title}`} tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">Activity</th>
                <th scope="col">Stopped here</th>
                <th scope="col">Checked it</th>
                <th scope="col">Got it right</th>
                <th scope="col">Checks until right</th>
                <th scope="col">Opened a hint</th>
                <th scope="col">Opened the answer</th>
              </tr>
            </thead>
            <tbody>
              {activities.map((a, i) => (
                <tr key={a.id}>
                  <th scope="row">
                    {i + 1}. {a.title}
                  </th>
                  <td>{a.stopped}</td>
                  <td>{a.tried}</td>
                  <td>{a.right}</td>
                  <td>{a.tries ?? "None yet"}</td>
                  <td>{a.hinted}</td>
                  <td>{a.helped}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Read>
  );
}

export function LabsAdmin({ client, can }: LaneTabProps) {
  const id = useId();
  const [said, setSaid] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const settings = useQuery({ queryKey: ["practice", "learn-settings", "labs"], queryFn: () => client.learnSettings() });
  const query = useQuery({ queryKey: ["engage", "labs"], queryFn: async () => (await client.request<{ labs: readonly LabRow[] }>(AT)).labs });
  const { save, problems } = useSave(
    ({ slug, title, published }: { readonly slug: string; readonly title: string; readonly published: boolean }) =>
      client.request<unknown>(`${AT}/${encodeURIComponent(slug)}`, { method: "PUT", body: JSON.stringify({ published }) }).then(() => (published ? `${title} is on the list again.` : `${title} is off the list. The work learners did in it is kept.`)),
    setSaid,
  );
  return (
    <section className="card la-admin" aria-labelledby={id}>
      <h2 id={id}>Labs</h2>
      <p className="notice">Real tables with activities on them, done in a notebook in the learner's browser. A new one comes with the content: upload it, and publish it there.</p>
      {settings.data !== undefined && settings.data.config.screens.find((x) => x.id === "labs")?.state !== "on" ? <p className="notice">The screen Labs is not on in Learn settings, so learners see none of these yet.</p> : null}
      <p role="status" className="la-said">
        {said}
      </p>
      <Problems of={problems} />
      <Read query={query} label="labs">
        {(labs) =>
          labs.length === 0 ? (
            <EmptyState icon={FlaskConical} compact>
              No lab is published yet.
            </EmptyState>
          ) : (
            <ul className="la-rows">
              {labs.map((l) => (
                <li key={l.slug}>
                  <div className="grow">
                    <strong>{l.title}</strong> {l.published ? null : <span className="pill">Off the list</span>}
                    <p className="notice">
                      {l.subject}, {l.level}, {l.minutes} min · {l.activities} activities · version {l.version}
                    </p>
                    <p className="notice">{l.learners === 0 ? "Nobody has started it yet." : `${plural(l.learners, "learner")}, ${l.finished} finished`}</p>
                  </div>
                  {l.learners === 0 ? null : (
                    <button type="button" className="secondary" aria-expanded={open === l.slug} aria-label={`Where learners stop in ${l.title}`} onClick={() => setOpen(open === l.slug ? null : l.slug)}>
                      Where learners stop
                    </button>
                  )}
                  <Gate allowed={can.content.publish} needs="the owner, or someone who may publish content" className="secondary" disabled={save.isPending} aria-label={`${l.published ? "Take" : "Put"} ${l.title} ${l.published ? "off" : "on"} the list`} onClick={() => save.mutate({ slug: l.slug, title: l.title, published: !l.published })}>
                    {l.published ? "Take off the list" : "Put on the list"}
                  </Gate>
                  {open === l.slug ? <Stops client={client} lab={l} /> : null}
                </li>
              ))}
            </ul>
          )
        }
      </Read>
    </section>
  );
}
