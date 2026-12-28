import { lazy, Suspense, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, FileQuestion, PencilLine } from "lucide-react";
import { Seg } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import { namespaceOf, type ContentRef } from "./Content.tsx";
import { Gate, NEEDS, type ContentCan } from "./content-kit.tsx";
import {
  failure,
  HINGLISH,
  itemPage,
  LANGUAGE_NAMES,
  LangPills,
  NOT_ON_LEARN,
  OfflineNote,
  plural,
  Problems,
  STATE_TONE,
  STATE_WORDS,
  TYPE_WORDS,
  useLearnAdmin,
  useOnline,
  when,
  type ItemPage,
} from "./content-shared.tsx";
import { Banner, EmptyState, SkeletonRows } from "./kit.tsx";

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const text = (value: unknown): string => (typeof value === "string" ? value : "");

const ScenePreview = lazy(() => import("./ScenePreview.tsx"));

/** A problem's interactive picture (`visuals`, kind `scene`), with its alt text in `language`; null without one. */
export function sceneOf(item: unknown, language: string): { readonly doc: unknown; readonly alt: string } | null {
  const visuals = (of: unknown): Record<string, unknown>[] => (isObject(of) && Array.isArray(of.visuals) ? of.visuals.filter(isObject) : []);
  const scene = visuals(item).find((v) => v.kind === "scene");
  if (scene === undefined) return null;
  const over = isObject(item) && isObject(item.translations) ? visuals(item.translations[language]).find((v) => v.id === scene.id) : undefined;
  return { doc: scene.data, alt: text(over?.alt) || text(scene.alt) };
}

/**
 * An item's texts in one language as Markdown for its preview: its own (`text_language`), or its translation laid over
 * them field by field (a section, option or question by its place), as Learn reads it. The text fields of each type
 * (docs/content/schema `$defs/text`); code, tests and answers stay out.
 */
export function previewOf(item: unknown, language: string): string {
  if (!isObject(item)) return "";
  const own = text(item.text_language) || "en";
  const over = language === own || !isObject(item.translations) ? {} : isObject(item.translations[language]) ? item.translations[language] : {};
  const field = (key: string): unknown => (over[key] !== undefined ? over[key] : item[key]);
  const list = (key: string): unknown[] => {
    const base = Array.isArray(item[key]) ? (item[key] as unknown[]) : [];
    const lay = Array.isArray(over[key]) ? (over[key] as unknown[]) : [];
    return base.map((b, i) => (isObject(b) && isObject(lay[i]) ? { ...b, ...lay[i] } : (lay[i] ?? b)));
  };
  const out: string[] = [`## ${text(field("title"))}`];
  const add = (heading: string, body: unknown) => {
    if (text(body) !== "") out.push(`### ${heading}`, text(body));
  };
  add("Statement", field("statement"));
  add("Input", field("input_format"));
  add("Output", field("output_format"));
  add("Constraints", field("constraints"));
  add("Passage", field("passage"));
  add("Question", field("stem"));
  const options = list("options").map(text).filter((o) => o !== "");
  if (options.length > 0) out.push(options.map((o, i) => `${i + 1}. ${o}`).join("\n"));
  const outcomes = list("outcomes").map(text).filter((o) => o !== "");
  if (outcomes.length > 0) out.push("### What you will learn", outcomes.map((o) => `- ${o}`).join("\n"));
  for (const s of list("sections")) if (isObject(s)) add(text(s.heading) || "Section", s.body);
  const hints = list("hints").map(text).filter((h) => h !== "");
  if (hints.length > 0) out.push("### Hints", hints.map((h, i) => `${i + 1}. ${h}`).join("\n"));
  add("Explanation", field("explanation"));
  add("Editorial", field("editorial"));
  return out.join("\n\n");
}

/**
 * One content item (P17, P26): where it stands (its versions, what learners see, its languages, where it is placed),
 * its texts in English and Hinglish as Learn draws them, its last check's report, and Edit and Publish. A save still on
 * the code runner shows here, and the page follows it. Reading needs `content:read`; Edit `content:edit`; Publish
 * `content:publish` and two-step sign-in.
 */
export function ContentItem({
  client,
  can,
  item,
  onEdit,
  onBack,
}: {
  readonly client: ConsoleClient;
  readonly can: ContentCan;
  readonly item: ContentRef;
  readonly onEdit: () => void;
  readonly onBack: () => void;
}) {
  const api = useLearnAdmin(client);
  const online = useOnline();
  const queryClient = useQueryClient();
  const ns = namespaceOf(item);
  const page = useQuery({
    queryKey: ["content", "item", ns, item.slug],
    queryFn: () => itemPage(api, ns, item.slug),
    // A save of it still on the code runner: look again every few seconds.
    refetchInterval: (query) => (query.state.data?.report?.status === "pending" || query.state.data?.report?.status === "checking" ? 3000 : false),
  });
  const publish = useMutation({
    mutationFn: (d: ItemPage) => client.publishContent(d.uploadId, [{ namespace: ns, slug: item.slug }]),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["content"] });
      void queryClient.invalidateQueries({ queryKey: ["practice", "problems"] });
      void queryClient.invalidateQueries({ queryKey: ["prep"] });
    },
  });
  const [language, setLanguage] = useState<string | null>(null);

  const back = (
    <button type="button" className="quiet" onClick={onBack}>
      <ArrowLeft aria-hidden="true" className="inline-icon" /> All content
    </button>
  );
  if (page.data === undefined) {
    const missing = page.error instanceof ConsoleError && page.error.status === 404;
    return (
      <section className="card prep-card content-item-page" aria-label="Content item">
        <div className="bar">{back}</div>
        {missing ? (
          <EmptyState icon={FileQuestion} action={{ label: "Back to all content", onClick: onBack }}>
            No item at this address (<span className="mono">{item.slug}</span>). It may have been made under another address.
          </EmptyState>
        ) : !online ? (
          <OfflineNote />
        ) : page.isError ? (
          <Banner tone="danger" title="This item could not be loaded">
            <p>{failure(page.error, "The server did not answer.")} Nothing is lost.</p>
            <button type="button" onClick={() => void page.refetch()}>
              Try again
            </button>
          </Banner>
        ) : (
          <SkeletonRows rows={5} columns={2} label="Loading the item…" />
        )}
      </section>
    );
  }

  const d = page.data;
  const own = d.languages[0] ?? "en";
  const other = own === HINGLISH ? "en" : HINGLISH;
  const shown = language ?? own;
  const scene = sceneOf(d.item, shown);
  const live = d.publishedVersion !== null && d.publishedVersion === d.version && d.publishedHash === d.hash;
  const later = NOT_ON_LEARN[d.type];
  const newer = d.report !== null && d.report.uploadId !== d.uploadId ? d.report : null;
  const waiting = newer !== null && (newer.status === "pending" || newer.status === "checking");
  const name = d.title === "" ? d.slug : d.title;
  const cannotEdit = d.notEditable ?? null;

  return (
    <section className="card prep-card content-item-page" aria-label={`Content item: ${name}`}>
      <div className="bar">
        {back}
        <span className="grow" />
        <Gate allowed={can.edit} needs={NEEDS.edit} onClick={onEdit} disabled={waiting || cannotEdit !== null}>
          <PencilLine aria-hidden="true" className="inline-icon" /> Edit
        </Gate>
        {live || later !== undefined ? null : (
          <Gate allowed={can.publish} needs={NEEDS.publish} className="secondary" onClick={() => publish.mutate(d)} disabled={publish.isPending || waiting}>
            {publish.isPending ? "Publishing…" : `Publish version ${d.version}`}
          </Gate>
        )}
      </div>
      <h2>{name}</h2>
      <p className="notice">
        {TYPE_WORDS[d.type] ?? d.type}, <span className="mono">{d.slug}</span>
      </p>

      {waiting ? (
        <Banner tone="info" title={`Version ${newer.version} is being checked`}>
          <p>A save of this item is on the code runner. This page updates by itself when its report is ready; until then the version below stays as it is.</p>
        </Banner>
      ) : newer !== null && newer.status === "failed" ? (
        <Banner tone="warning" title="The last save did not pass its checks">
          <p>Nothing of it was kept: the version below is still the current one. What failed is in the report below; edit the item and save again.</p>
        </Banner>
      ) : null}
      {cannotEdit !== null ? (
        <Banner tone="info" title="The editor cannot save this item as it is">
          <p>{cannotEdit[0]!.toUpperCase() + cannotEdit.slice(1)}.</p>
        </Banner>
      ) : null}
      {publish.isSuccess ? (
        publish.data.refused.length > 0 ? (
          <Banner tone="warning" title="Not published">
            <p>{publish.data.refused.map((r) => r.message).join(" ")}</p>
          </Banner>
        ) : (
          <Banner tone="success" title={`Version ${d.version} is live.`}>
            <p>Learners see it now.</p>
          </Banner>
        )
      ) : null}
      {publish.isError ? (
        <p className="error" role="alert">
          {failure(publish.error, "It could not be published. Try again.")}
        </p>
      ) : null}

      <dl className="content-overview">
        <dt>State</dt>
        <dd>
          <span className={STATE_TONE[d.state]}>{STATE_WORDS[d.state]}</span>{" "}
          {d.state === "published"
            ? `Version ${d.version} is what learners see.`
            : d.state === "changed"
              ? `Version ${d.publishedVersion} is live; version ${d.version} waits to be published.`
              : (later ?? `Version ${d.version}. Learners see it once it is published.`)}
        </dd>
        <dt>Languages</dt>
        <dd>
          <LangPills languages={d.languages} />
        </dd>
        <dt>Placed in</dt>
        <dd>
          {d.places.length === 0
            ? "No course yet"
            : d.places.map((p) => `${p.track}, ${p.module}${p.position === null ? "" : `, place ${p.position + 1}`}`).join("; ")}
        </dd>
        <dt>Changed</dt>
        <dd>{when(d.updatedAt)}</dd>
        {d.publishedAt === null ? null : (
          <>
            <dt>Published</dt>
            <dd>
              {when(d.publishedAt)}
              {d.publishedBy === null ? "" : ` by ${d.publishedBy}`}
            </dd>
          </>
        )}
      </dl>

      <div className="bar">
        <strong>Preview</strong>
        <span className="grow" />
        {d.languages.includes(other) ? (
          <Seg
            label="Preview language"
            value={shown}
            onChange={setLanguage}
            items={[
              { id: own, label: `${LANGUAGE_NAMES[own] ?? own} (its own)` },
              { id: other, label: LANGUAGE_NAMES[other] ?? other },
            ]}
          />
        ) : (
          <span className="notice">{LANGUAGE_NAMES[own] ?? own} only: no Hinglish yet</span>
        )}
      </div>
      {/* It scrolls past 32rem, so the keyboard can reach it (axe: scrollable-region-focusable). */}
      <div className="content-preview" data-content lang={shown} tabIndex={0} role="region" aria-label={`Preview, ${LANGUAGE_NAMES[shown] ?? shown}`}>
        <Markdown source={previewOf(d.item, shown)} headingBase={3} />
      </div>
      {scene === null ? null : (
        <Suspense fallback={<SkeletonRows rows={3} />}>
          <ScenePreview doc={scene.doc} alt={scene.alt} lang={shown} />
        </Suspense>
      )}

      <div className="bar">
        <strong>Last check</strong>
        <span className="notice">{d.checkedAt === null ? "" : when(d.checkedAt)}</span>
      </div>
      {d.problems.length > 0 ? <Problems problems={d.problems} label={`What failed in ${name}`} /> : <p className="notice">Passed every check.</p>}
      {d.warnings.length > 0 ? (
        <details>
          <summary>{plural(d.warnings.length, "note")} for the reviewer</summary>
          <ul>
            {d.warnings.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </details>
      ) : null}
    </section>
  );
}
