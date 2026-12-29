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
const AT = "/practice-admin/labs";
const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

export function LabsAdmin({ client, can }: LaneTabProps) {
  const id = useId();
  const [said, setSaid] = useState("");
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
                  <Gate allowed={can.content.publish} needs="the owner, or someone who may publish content" className="secondary" disabled={save.isPending} aria-label={`${l.published ? "Take" : "Put"} ${l.title} ${l.published ? "off" : "on"} the list`} onClick={() => save.mutate({ slug: l.slug, title: l.title, published: !l.published })}>
                    {l.published ? "Take off the list" : "Put on the list"}
                  </Gate>
                </li>
              ))}
            </ul>
          )
        }
      </Read>
    </section>
  );
}
