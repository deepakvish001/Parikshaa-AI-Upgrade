import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { Seg } from "@parikshaa/brand/kit";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import type { ContentGateProblem } from "../learn-admin-api.ts";
import { namespaceOf, type ContentRef } from "./Content.tsx";
import { formKindOf } from "./content-form/kind.ts";
import { Gate, NEEDS, type ContentCan } from "./content-kit.tsx";
import { failure, GATE_WORDS, HINGLISH, itemPage, LANGUAGE_NAMES, OfflineNote, UploadReport, useLearnAdmin, useOnline, type ItemPage, type SavedDraft } from "./content-shared.tsx";
import { Banner, SkeletonRows } from "./kit.tsx";

// The form view of an item (P29a-lite: extras, a lesson's sections, MCQs), a chunk of its own: the JSON view does not need it.
const ContentForm = lazy(() => import("./ContentForm.tsx").then((m) => ({ default: m.ContentForm })));

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const pretty = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;

/** A new item's start, by type: what every item names; the check lists what its type needs besides. */
export const STARTERS: Readonly<Record<string, { readonly label: string; readonly item: Record<string, unknown> }>> = {
  lesson: { label: "Lesson", item: { schema: "parikshaa.content/lesson@1", slug: "", version: 1, title: "", tier: "public", text_language: "en" } },
  mcq: { label: "MCQ", item: { schema: "parikshaa.content/mcq@1", slug: "", version: 1, title: "", tier: "public", text_language: "en", kind: "mcq" } },
  dsa: { label: "DSA problem", item: { schema: "parikshaa.content/dsa-problem@1", slug: "", version: 1, title: "", tier: "public", text_language: "en" } },
  web: { label: "Web problem", item: { schema: "parikshaa.content/web-problem@1", slug: "", version: 1, title: "", tier: "public", text_language: "en" } },
  sql: { label: "SQL problem", item: { schema: "parikshaa.content/sql-problem@1", slug: "", version: 1, title: "", tier: "public", text_language: "en" } },
};

/** An item split for the editor: its own language's fields, and the other language's translation (its own object). */
export function splitItem(item: unknown): { readonly base: string; readonly other: string; readonly own: string } {
  const it = isObject(item) ? item : {};
  const { translations, ...base } = it;
  const own = typeof it.text_language === "string" ? it.text_language : "en";
  const otherLang = own === HINGLISH ? "en" : HINGLISH;
  const other = isObject(translations) && isObject(translations[otherLang]) ? translations[otherLang] : null;
  return { base: pretty(base), other: other === null ? "" : pretty(other), own };
}

/** Where JSON.parse stopped, as a line and column, from its message's position. */
function parseProblem(source: string): string | null {
  if (source.trim() === "") return null;
  try {
    JSON.parse(source);
    return null;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const at = /position (\d+)/.exec(message);
    if (at === null) return message;
    const before = source.slice(0, Number(at[1]));
    const line = before.split("\n").length;
    return `Line ${line}, column ${before.length - before.lastIndexOf("\n")}: ${message.replace(/ in JSON at position \d+.*$/, "")}`;
  }
}

/**
 * The two texts put back into one item: the base, and the other language as `translations[<it>]`, other translations the
 * item had kept as they were (owner, 16 Dec 2026: content is English and Hinglish, so there are none new). Null when
 * either is not JSON, or the base is not an object.
 */
export function joinItem(base: string, other: string, own: string, kept: unknown): Record<string, unknown> | null {
  try {
    const b: unknown = JSON.parse(base);
    if (!isObject(b)) return null;
    const otherLang = own === HINGLISH ? "en" : HINGLISH;
    const rest = isObject(kept) && isObject(kept.translations) ? Object.fromEntries(Object.entries(kept.translations).filter(([k]) => k !== otherLang)) : {};
    const t: unknown = other.trim() === "" ? null : JSON.parse(other);
    if (t !== null && !isObject(t)) return null;
    const translations = { ...rest, ...(t === null ? {} : { [otherLang]: t }) };
    return Object.keys(translations).length === 0 ? b : { ...b, translations };
  } catch {
    return null;
  }
}

/**
 * An item's editor (P29a-lite): its JSON in its own language (English, marked as its own) and in Hinglish
 * (`translations["hi-Latn"]`), each read as it is typed; Check (the gates that need no runner, nothing kept); Save
 * draft, a one-item upload through every gate, whose report follows here until it is done, with Publish for a
 * reviewer. A change not saved is guarded. `item` null is a new one. The form view (lane L7) loads on its own.
 */
export function ContentEditor({
  client,
  can,
  item,
  onDone,
}: {
  readonly client: ConsoleClient;
  readonly can: ContentCan;
  readonly item: ContentRef | null;
  /** Leave the editor: with the item saved (a new one's address once it has one), or null for nothing saved. */
  readonly onDone: (saved: ContentRef | null) => void;
}) {
  const api = useLearnAdmin(client);
  const online = useOnline();
  const page = useQuery({
    queryKey: ["content", "item", item === null ? "new" : namespaceOf(item), item?.slug ?? ""],
    queryFn: () => itemPage(api, namespaceOf(item!), item!.slug),
    enabled: item !== null,
    // The editor keeps what it opened: a later read must not move the text under the person typing.
    staleTime: Infinity,
  });
  if (item !== null && page.data === undefined) {
    return (
      <section className="card prep-card content-editor" aria-label="Content editor">
        {!online ? (
          <OfflineNote />
        ) : page.isError ? (
          <Banner tone="danger" title="This item could not be opened">
            <p>{failure(page.error, "The server did not answer.")} Nothing is lost.</p>
            <div className="row">
              <button type="button" onClick={() => void page.refetch()}>
                Try again
              </button>
              <button type="button" className="quiet" onClick={() => onDone(null)}>
                Back
              </button>
            </div>
          </Banner>
        ) : (
          <SkeletonRows rows={8} columns={1} label="Opening the item…" />
        )}
      </section>
    );
  }
  return <Editor key={page.data?.hash ?? "new"} client={client} can={can} item={item} page={page.data ?? null} onDone={onDone} />;
}

function Editor({
  client,
  can,
  item,
  page,
  onDone,
}: {
  readonly client: ConsoleClient;
  readonly can: ContentCan;
  readonly item: ContentRef | null;
  readonly page: ItemPage | null;
  readonly onDone: (saved: ContentRef | null) => void;
}) {
  const api = useLearnAdmin(client);
  const [start] = useState(() => splitItem(page?.item ?? STARTERS.lesson!.item));
  const [base, setBase] = useState(start.base);
  const [other, setOther] = useState(start.other);
  const [own, setOwn] = useState(start.own);
  const otherLang = own === HINGLISH ? "en" : HINGLISH;
  const [language, setLanguage] = useState(own);
  const [checked, setChecked] = useState<{ readonly ok: boolean; readonly problems: readonly ContentGateProblem[]; readonly warnings: readonly string[] } | null>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const editing = language === own ? "base" : "other";
  const text = editing === "base" ? base : other;
  const problem = parseProblem(text) ?? parseProblem(editing === "base" ? other : base);
  const joined = joinItem(base, other, own, page?.item);
  const dirty = base !== start.base || other !== start.other;
  // Two views of the one item (TP1 L7): its JSON, or a form for the types that have one (content-form/kind.ts). The
  // form writes back into the two texts, so Check, Save draft and the version check are the same for both.
  const formKind = formKindOf(joined);
  const [view, setView] = useState<"json" | "form">("json");
  const inForm = view === "form" && formKind !== null;
  const fromForm = (next: Readonly<Record<string, unknown>>) => {
    const split = splitItem(next);
    setBase(split.base);
    setOther(split.other);
  };

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  // What the last check or save found: it stays listed while the text is fixed, so each problem's link still leads there.
  const [found, setFound] = useState<readonly ContentGateProblem[]>([]);
  const check = useMutation({
    mutationFn: (it: unknown) => api.checkContentItem(it),
    onSuccess: (result) => {
      setChecked(result);
      setFound(result.problems);
    },
  });
  const save = useMutation({
    mutationFn: (it: unknown) =>
      (page === null ? api.createContentItem(it) : api.saveContentDraft(page.namespace, page.slug, it, { version: page.version, hash: page.hash })) as Promise<SavedDraft>,
    onSuccess: (result) => {
      setChecked(null);
      setFound(result.problems);
    },
  });
  const saved = save.data ?? null;
  // How the save's one item stands now: its report (the same query UploadReport polls), else the save's answer.
  const followed = useQuery({
    queryKey: ["content", "upload", saved?.uploadId ?? ""],
    queryFn: () => client.contentUpload(saved!.uploadId),
    enabled: saved !== null && saved.status !== "unchanged",
  });
  const outcome = followed.data?.items[0]?.status ?? saved?.status ?? null;
  // Kept, or on its way: the item moved on, so another save from this text would be stale. A failed, skipped or
  // unchanged save kept nothing: fix the text and save again.
  const kept = saved !== null && (outcome === "pending" || outcome === "checking" || outcome === "passed");
  const sameAsSent = saved !== null && JSON.stringify(save.variables) === JSON.stringify(joined);
  const problems = found;
  const stale = save.error instanceof ConsoleError && (save.error.code === "stale" || save.error.code === "slug_taken");

  const leave = () => {
    if (dirty && !kept && !window.confirm("Leave without saving? Your changes here are not kept.")) return;
    onDone(saved !== null && kept ? { ns: saved.namespace, slug: saved.slug } : (item ?? null));
  };
  /** Put the cursor on the field a problem names, in the language it is in. */
  const goTo = (path: string) => {
    const translated = path.startsWith(`translations.${otherLang}.`);
    const field = (translated ? path.slice(`translations.${otherLang}.`.length) : path).split(".").pop()!.replace(/\[\d+\]$/, "");
    setLanguage(translated ? otherLang : own);
    // The form shows each problem at its field; the JSON view is where the cursor can be put on it.
    setView("json");
    requestAnimationFrame(() => {
      const el = area.current;
      if (el === null) return;
      const at = el.value.indexOf(`"${field}"`);
      el.focus();
      if (at >= 0) el.setSelectionRange(at, at + field.length + 2);
    });
  };

  const title = page === null ? "New item" : `Edit: ${page.title === "" ? page.slug : page.title}`;
  return (
    <section className="card prep-card content-editor" aria-label={title}>
      <div className="bar">
        <button type="button" className="quiet" onClick={leave}>
          <ArrowLeft aria-hidden="true" className="inline-icon" /> {page === null ? "All content" : "Back to the item"}
        </button>
      </div>
      <h2>{title}</h2>
      <p className="notice">
        The item as the content format writes it (docs/content), in its own language and in Hinglish. Check finds what the format and the rules would refuse; Save draft sends it
        through every check, the code runner's too, and keeps it as a draft. Learners see nothing until it is published.
        {page !== null && page.publishedVersion === page.version ? ` Version ${page.version} is live: a save becomes version ${page.version + 1}, and ${page.version} stays live until that is published.` : ""}
      </p>

      {page === null ? (
        <label className="select">
          Type{" "}
          <select
            onChange={(e) => {
              const next = splitItem(STARTERS[e.target.value]!.item);
              setBase(next.base);
              setOther(next.other);
              setOwn(next.own);
              setLanguage(next.own);
            }}
            // Once its text is more than a type's start, the type stays: switching would throw the writing away.
            disabled={!Object.values(STARTERS).some((st) => splitItem(st.item).base === base)}
          >
            {Object.entries(STARTERS).map(([id, s]) => (
              <option key={id} value={id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      ) : null}

      {formKind === null ? null : (
        <div className="row">
          <Seg
            label="View"
            value={inForm ? "form" : "json"}
            onChange={setView}
            items={[
              { id: "form", label: "Form" },
              { id: "json", label: "JSON" },
            ]}
          />
        </div>
      )}
      <div className="row">
        <Seg
          label="Language to edit"
          value={language}
          onChange={setLanguage}
          items={[
            { id: own, label: `${LANGUAGE_NAMES[own] ?? own} (its own)` },
            { id: otherLang, label: LANGUAGE_NAMES[otherLang] ?? otherLang },
          ]}
        />
      </div>
      {inForm ? (
        <Suspense fallback={<SkeletonRows rows={6} columns={1} label="Opening the form…" />}>
          <ContentForm item={item} value={joined} onChange={fromForm} lang={language === HINGLISH ? HINGLISH : "en"} problems={problems} client={client} />
        </Suspense>
      ) : (
        <>
        <label htmlFor="content-json" className="visually-hidden">
          {editing === "base" ? `The item in ${LANGUAGE_NAMES[own] ?? own}, as JSON` : `Its ${LANGUAGE_NAMES[otherLang] ?? otherLang}, as JSON: translations.${otherLang}`}
        </label>
        <textarea
          id="content-json"
          ref={area}
          className="mono"
          spellCheck={false}
          value={text}
          placeholder={editing === "other" ? `No ${LANGUAGE_NAMES[otherLang]} yet: write its fields here as JSON, such as { "title": "…" }` : undefined}
          aria-invalid={parseProblem(text) !== null}
          aria-describedby="content-json-state"
          onChange={(e) => (editing === "base" ? setBase(e.target.value) : setOther(e.target.value))}
        />
        </>
      )}
      <p id="content-json-state" className={problem === null ? "notice" : "error"} role={problem === null ? undefined : "alert"}>
        {problem === null ? (joined === null ? "The item must be one JSON object." : kept ? "Saved as a draft." : dirty ? "Not saved yet." : "No changes.") : `Not JSON yet. ${problem}`}
      </p>

      <div className="row">
        <Gate allowed={can.edit} needs={NEEDS.edit} className="secondary" disabled={joined === null || check.isPending} onClick={() => joined !== null && check.mutate(joined)}>
          {check.isPending ? "Checking…" : "Check"}
        </Gate>
        <Gate
          allowed={can.edit}
          needs={NEEDS.edit}
          disabled={joined === null || save.isPending || kept || sameAsSent || (!dirty && page !== null)}
          onClick={() => joined !== null && save.mutate(joined)}
        >
          {save.isPending ? "Saving…" : "Save draft"}
        </Gate>
      </div>

      {check.isError ? (
        <p className="error" role="alert">
          Not checked. {failure(check.error, "The server did not answer: try again.")}
        </p>
      ) : null}
      {checked !== null ? (
        <p className={checked.ok ? "notice" : "error"} role="status">
          {checked.ok ? "The format and the rules find nothing wrong. Save it to run the code runner's checks." : "Fix what is listed below, then check again."}
        </p>
      ) : null}
      {problems.length > 0 ? (
        <ul className="problems" aria-label="What the checks found">
          {problems.map((p, i) => (
            <li key={i}>
              <strong>{GATE_WORDS[p.gate] ?? p.gate}:</strong>{" "}
              {p.path === null ? null : (
                <button type="button" className="link" onClick={() => goTo(p.path!)}>
                  {p.path}
                </button>
              )}{" "}
              {p.message}
            </li>
          ))}
        </ul>
      ) : null}
      {save.isError ? (
        <Banner tone="danger" title={stale ? "Not saved: the item changed" : "Not saved"}>
          <p>
            {failure(save.error, "The server did not answer.")} {stale ? "Copy your changes, then open the item again." : "Your text is still here: try again."}
          </p>
        </Banner>
      ) : null}
      {saved?.status === "unchanged" && sameAsSent ? <p className="notice" role="status">The same content is kept already: nothing to save.</p> : null}
      {saved !== null && saved.status !== "unchanged" ? (
        <>
          <p className={kept ? "notice" : "error"} role="status">
            {kept
              ? `Saved as version ${saved.version}. Its report follows below until every check is done.`
              : `Not kept: version ${saved.version} failed its checks, and the item is as it was. Fix what the report lists, then save again.`}
          </p>
          <UploadReport key={saved.uploadId} client={client} id={saved.uploadId} publish={can.publish} pollMs={2000} />
          {kept || page !== null ? (
            <div className="row">
              <button type="button" onClick={() => (kept ? onDone({ ns: saved.namespace, slug: saved.slug }) : leave())}>
                Open the item
              </button>
            </div>
          ) : null}
        </>
      ) : null}

    </section>
  );
}
