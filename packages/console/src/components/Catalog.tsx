import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Copy, Eye, EyeOff, GripVertical, Network, Plus, RefreshCw, Save, Search, Trash2, WifiOff } from "lucide-react";
import { PHONE_QUERY, Seg, useMedia } from "@parikshaa/brand/kit";
import { Drawer } from "@parikshaa/brand/ui";
import {
  CARD_BADGES,
  CATALOG_LIMITS,
  CATALOG_PARENTS,
  CODE_LANGS,
  COVER_MOTIFS,
  COVER_TONES,
  SHEET_OPENINGS,
  type CatalogFaq,
  type CatalogKind,
  type CatalogNodeDraft,
  type CatalogWidget,
  type StaffCard,
  type StaffCatalog,
  type StaffItem,
  type StaffNode,
  type TextLanguage,
} from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import { LearnAdminApi, type CatalogItemDraft } from "../learn-admin-api.ts";
import { Gate, NEEDS, type Allowed, type ContentCan } from "./content-kit.tsx";
import { Banner, EmptyState, SkeletonRows } from "./kit.tsx";
import "./catalog.css";

/**
 * Learn's catalog (migration 0099, TP1 lane L1; docs/learn/launch/tp1/map-catalog.md): hubs and their roadmaps,
 * a roadmap's steps and their cards, courses and sheets with their sections, and a hand-picked section's problems
 * and lessons. Built and ordered here, in English with Hinglish beside it, and published to Learn node by node.
 *
 * A site with no rows of its own shows learners the built-in launch catalog; "Use the launch courses" copies it in
 * (published, as learners see it), and from then on Learn serves what this page saves. Order by dragging a row's
 * grip, by its up and down buttons, or with Alt and the arrow keys on its name: one save a move, undone if someone
 * changed the same list meanwhile.
 *
 * Drafts are a content editor's; what learners see (publishing, and changing or reordering anything live) is a
 * reviewer's or an owner's, with two-step sign-in (the API decides; the buttons say so first).
 */

const KEY = ["practice", "catalog"];

const KIND_NAME: Readonly<Record<CatalogKind, string>> = { hub: "Hub", roadmap: "Roadmap", step: "Step", course: "Course", sheet: "Sheet", section: "Section", subsection: "Sub-section" };
const CHILD_KIND: Partial<Readonly<Record<CatalogKind, CatalogKind>>> = { hub: "roadmap", roadmap: "step", course: "section", sheet: "section", section: "subsection" };
const LANG_NAME: Readonly<Record<TextLanguage, string>> = { en: "English", "hi-Latn": "Hinglish" };
const TONE_NAME: Readonly<Record<string, string>> = { pen: "Blue (tracks)", teal: "Teal (DSA)", coin: "Gold (languages)", ai: "Violet (CP)" };
const STAGES = Array.from({ length: 13 }, (_, i) => `S${i}`);
/** A new sheet's levels, as the API reads a sheet with none (learn-catalog.ts DEFAULT_SHEET_META); its own words. */
const SHEET_LEVELS = [
  { tier: 1, label: "Warm-up", difficulties: ["easy"] },
  { tier: 2, label: "Steady", difficulties: ["medium"] },
  { tier: 3, label: "Stretch", difficulties: ["hard"] },
];

const isStale = (error: unknown) => error instanceof ConsoleError && error.code === "stale";
const STALE = "Someone else changed this part of the catalog since you opened it. It has been reloaded: make your change again.";
const failure = (error: unknown, fallback: string) => (isStale(error) ? STALE : error instanceof ConsoleError ? (error.detail ?? fallback) : fallback);

/** Drafts: an editor's, or a publisher's (a reviewer has no edit of their own). */
const draftAllowed = (can: ContentCan): Allowed => (can.edit === "yes" ? "yes" : can.publish === "yes" ? "yes" : can.edit !== "no" ? can.edit : can.publish);
/** What a change to this node needs: a publisher once learners see it. */
const changeAllowed = (can: ContentCan, live: boolean): Allowed => (live ? can.publish : draftAllowed(can));
const NEEDS_DRAFT = `${NEEDS.edit}, or a reviewer`;

const other = (lang: TextLanguage): TextLanguage => (lang === "en" ? "hi-Latn" : "en");
const byPosition = (a: StaffNode, b: StaffNode) => a.position - b.position || a.id.localeCompare(b.id);

/** The tree's children, by parent id ("" for the nodes that stand alone), in order. */
function childrenOf(nodes: readonly StaffNode[]): ReadonlyMap<string, readonly StaffNode[]> {
  const map = new Map<string, StaffNode[]>();
  for (const n of nodes) {
    const key = n.parentId ?? "";
    map.set(key, [...(map.get(key) ?? []), n]);
  }
  for (const list of map.values()) list.sort(byPosition);
  return map;
}

/** The tree with one list in a new order (optimistic, before the save answers). */
function withOrder(tree: StaffCatalog, ids: readonly string[]): StaffCatalog {
  const at = new Map(ids.map((id, i) => [id, i]));
  return { ...tree, nodes: tree.nodes.map((n) => (at.has(n.id) ? { ...n, position: at.get(n.id)! } : n)) };
}

const replaceNode = (tree: StaffCatalog | undefined, node: StaffNode): StaffCatalog | undefined =>
  tree === undefined ? tree : { ...tree, nodes: tree.nodes.map((n) => (n.id === node.id ? node : n)), missing: missingWith(tree.missing, node) };

function missingWith(missing: StaffCatalog["missing"], node: StaffNode): StaffCatalog["missing"] {
  const next = { ...missing };
  const hg = node.textLanguage === "hi-Latn" || (node.translations["hi-Latn"]?.title ?? "").trim() !== "";
  if (hg) delete next[node.id];
  else next[node.id] = ["hi-Latn"];
  return next;
}

const move = <T,>(list: readonly T[], from: number, to: number): T[] => {
  if (to < 0 || to >= list.length || from === to) return [...list];
  const next = [...list];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved!);
  return next;
};

type Editing = { readonly mode: "node"; readonly id: string } | { readonly mode: "new"; readonly kind: CatalogKind; readonly parentId: string | null };

export function Catalog({ client, can }: { readonly client: ConsoleClient; readonly can: ContentCan }) {
  const api = useMemo(() => new LearnAdminApi(client), [client]);
  const queryClient = useQueryClient();
  const tree = useQuery({ queryKey: KEY, queryFn: () => api.catalog() });
  const phone = useMedia(PHONE_QUERY);
  const [pane, setPane] = useState<"tree" | "edit">("tree");
  const [editing, setEditing] = useState<Editing | null>(null);
  const [said, setSaid] = useState("");
  const [error, setError] = useState<string | null>(null);
  const online = useOnline();
  const seed = useMutation({
    mutationFn: () => api.seedCatalog(),
    onSuccess: (next) => {
      queryClient.setQueryData(KEY, next);
      setSaid("The launch courses are now this site's catalog.");
    },
  });

  const open = (next: Editing) => {
    setEditing(next);
    setError(null);
    if (phone) {
      setPane("edit");
      focusEdit.current = true;
    }
  };

  // On a phone one pane shows at a time: a pick in the tree moves focus to the editor's heading, and a pane that
  // drops the focused element (switching back to the tree) puts it on the part being edited, never on the page.
  const root = useRef<HTMLElement>(null);
  const focusEdit = useRef(false);
  useEffect(() => {
    if (!phone || root.current === null) return;
    const lost = document.activeElement === null || document.activeElement === document.body;
    const wanted = pane === "edit" ? focusEdit.current : lost;
    focusEdit.current = false;
    if (!wanted) return;
    const target =
      pane === "edit"
        ? root.current.querySelector<HTMLElement>(".catalog-edit h3[tabindex]")
        : (root.current.querySelector<HTMLElement>('.catalog-pick[aria-current="true"]') ?? root.current.querySelector<HTMLElement>(".catalog-pick"));
    target?.focus();
  }, [pane, editing, phone]);

  /** One drop or one key press: the list's new order, saved at once and undone if the save is refused. */
  const reorder = async (list: readonly StaffNode[], from: number, to: number) => {
    const before = queryClient.getQueryData<StaffCatalog>(KEY);
    if (before === undefined || to < 0 || to >= list.length || from === to) return;
    const moved = list[from]!;
    const order = move(list, from, to).map((n) => n.id);
    queryClient.setQueryData(KEY, withOrder(before, order));
    setError(null);
    try {
      if (moved.parentId === null) queryClient.setQueryData(KEY, await api.orderCatalogRoots(moved.kind as "hub" | "course" | "sheet", order, list.map((n) => n.id)));
      else {
        const parent = before.nodes.find((n) => n.id === moved.parentId);
        if (parent === undefined) throw new Error("This part is not in the catalog any more.");
        const saved = await api.orderCatalogChildren(parent.id, order, parent.version);
        queryClient.setQueryData<StaffCatalog>(KEY, (t) => replaceNode(t, saved));
      }
      setSaid(`${moved.title}: moved to place ${to + 1} of ${list.length}.`);
    } catch (e) {
      queryClient.setQueryData(KEY, before);
      setError(failure(e, "The new order could not be saved; it is back as it was."));
      if (isStale(e)) void queryClient.invalidateQueries({ queryKey: KEY });
    }
  };

  const data = tree.data;
  const editingNode = editing?.mode === "node" ? data?.nodes.find((n) => n.id === editing.id) : undefined;

  return (
    <section ref={root} className="card catalog" aria-labelledby="catalog-title">
      <div className="bar">
        <h2 id="catalog-title">Catalog</h2>
        {data !== undefined && !data.builtIn ? (
          <span className="catalog-new">
            {(["hub", "course", "sheet"] as const).map((kind) => (
              <Gate key={kind} allowed={draftAllowed(can)} needs={NEEDS_DRAFT} onClick={() => open({ mode: "new", kind, parentId: null })}>
                <Plus aria-hidden="true" /> New {KIND_NAME[kind].toLowerCase()}
              </Gate>
            ))}
          </span>
        ) : null}
      </div>
      <p className="notice">
        What Learn's Courses page, roadmaps and sheets show, in order. Drafts stay hidden from learners until they are published. Write each part in English or Hinglish, with the
        other language beside it.
      </p>
      <p className="visually-hidden" role="status">
        {said}
      </p>
      {!online ? (
        <Banner tone="warning" title="You are offline">
          <p>Nothing you saved is lost. Changes wait until you are back online.</p>
        </Banner>
      ) : null}
      {error !== null ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}

      {tree.isPending ? (
        <SkeletonRows rows={6} columns={3} label="Loading the catalog…" />
      ) : tree.isError ? (
        <EmptyState icon={online ? Network : WifiOff} compact action={{ label: "Try again", icon: RefreshCw, onClick: () => void tree.refetch() }}>
          The catalog could not be loaded. Nothing is lost.
        </EmptyState>
      ) : data!.builtIn ? (
        <BuiltIn catalog={data!} can={can} seeding={seed.isPending} failed={seed.isError ? failure(seed.error, "The launch courses could not be copied; try again.") : null} onSeed={() => seed.mutate()} />
      ) : (
        <>
          {phone ? (
            <Seg
              label="Show"
              value={pane}
              onChange={setPane}
              items={[
                { id: "tree", label: "Tree" },
                { id: "edit", label: "Edit", disabled: editing === null },
              ]}
            />
          ) : null}
          <div className="catalog-layout">
            {!phone || pane === "tree" ? (
              <CatalogTree catalog={data!} can={can} selected={editing?.mode === "node" ? editing.id : null} onSelect={(id) => open({ mode: "node", id })} onReorder={reorder} />
            ) : null}
            {!phone || pane === "edit" ? (
              <div className="catalog-edit">
                {editing === null ? (
                  <EmptyState icon={Network} compact>
                    Pick a part of the catalog to change it, or make a new hub, course or sheet.
                  </EmptyState>
                ) : editing.mode === "node" && editingNode === undefined ? (
                  <EmptyState icon={Network} compact>
                    That part is not in the catalog any more.
                  </EmptyState>
                ) : (
                  <NodeEditor
                    key={editing.mode === "node" ? `${editing.id}:${editingNode!.version}` : `new:${editing.kind}:${editing.parentId ?? ""}`}
                    api={api}
                    client={client}
                    can={can}
                    catalog={data!}
                    node={editingNode ?? null}
                    kind={editing.mode === "new" ? editing.kind : editingNode!.kind}
                    parentId={editing.mode === "new" ? editing.parentId : editingNode!.parentId}
                    onOpen={open}
                    onSaid={setSaid}
                    onGone={() => setEditing(null)}
                  />
                )}
              </div>
            ) : null}
          </div>
        </>
      )}
    </section>
  );
}

function useOnline(): boolean {
  const [online, setOnline] = useState(typeof navigator === "undefined" ? true : navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}

/** The first time: Learn shows the built-in launch catalog; copy it here to change it. */
function BuiltIn({ catalog, can, seeding, failed, onSeed }: { catalog: StaffCatalog; can: ContentCan; seeding: boolean; failed: string | null; onSeed: () => void }) {
  const courses = catalog.nodes.filter((n) => n.kind === "course").length;
  const sheets = catalog.nodes.filter((n) => n.kind === "sheet").length;
  return (
    <div className="catalog-first">
      <EmptyState icon={Copy}>
        Learn is showing the built-in launch catalog: {courses} courses and {sheets} sheet{sheets === 1 ? "" : "s"} on one roadmap. Copy it here to rename, reorder, add to or hide
        any part of it. Learners see no change until you do.
      </EmptyState>
      <Gate allowed={can.publish} needs={NEEDS.publish} className="primary" onClick={onSeed} disabled={seeding}>
        <Copy aria-hidden="true" /> {seeding ? "Copying…" : "Use the launch courses"}
      </Gate>
      {failed !== null ? (
        <p className="error" role="alert">
          {failed}
        </p>
      ) : null}
    </div>
  );
}

// --- the tree ------------------------------------------------------------------------------------------------------

function CatalogTree({
  catalog,
  can,
  selected,
  onSelect,
  onReorder,
}: {
  catalog: StaffCatalog;
  can: ContentCan;
  selected: string | null;
  onSelect: (id: string) => void;
  onReorder: (list: readonly StaffNode[], from: number, to: number) => Promise<void>;
}) {
  const children = useMemo(() => childrenOf(catalog.nodes), [catalog.nodes]);
  const [shut, setShut] = useState<ReadonlySet<string>>(() => new Set(catalog.nodes.filter((n) => n.kind === "course" || n.kind === "sheet").map((n) => n.id)));
  const [dragging, setDragging] = useState<{ readonly id: string; readonly list: string } | null>(null);
  const roots = children.get("") ?? [];
  const byId = useMemo(() => new Map(catalog.nodes.map((n) => [n.id, n])), [catalog.nodes]);

  /** Whether this account may reorder a list: a publisher's once anything in it, or its parent, is live. */
  const mayReorder = (list: readonly StaffNode[]): boolean => {
    const parent = list[0]?.parentId === null || list[0] === undefined ? null : byId.get(list[0].parentId);
    const live = parent === null ? list.some((n) => n.published) : parent?.published === true;
    return changeAllowed(can, live) === "yes";
  };

  const rows = (list: readonly StaffNode[], depth: number, listKey: string): ReactNode => {
    const movable = list.length > 1 && mayReorder(list);
    return list.map((node, index) => {
      const kids = children.get(node.id) ?? [];
      const isOpen = !shut.has(node.id);
      const missing = (catalog.missing[node.id] ?? []).length > 0;
      const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (!event.altKey || !movable || (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return;
        event.preventDefault();
        void onReorder(list, index, index + (event.key === "ArrowUp" ? -1 : 1));
      };
      return (
        <li
          key={node.id}
          className={dragging === null ? undefined : dragging.id === node.id ? "dragging" : dragging.list === listKey ? "drop-target" : undefined}
          onDragOver={(event) => {
            if (dragging?.list === listKey) event.preventDefault();
          }}
          onDrop={(event) => {
            event.preventDefault();
            event.stopPropagation();
            if (dragging?.list === listKey) void onReorder(list, list.findIndex((n) => n.id === dragging.id), index);
            setDragging(null);
          }}
        >
          <div className={`catalog-row${node.id === selected ? " on" : ""}`} style={{ paddingInlineStart: `calc(${depth} * var(--space-4))` }}>
            {movable ? (
              <span
                className="drag-handle"
                draggable
                aria-hidden="true"
                title="Drag to reorder"
                onDragStart={(event) => {
                  event.dataTransfer.effectAllowed = "move";
                  event.dataTransfer.setData("text/plain", node.id);
                  setDragging({ id: node.id, list: listKey });
                }}
                onDragEnd={() => setDragging(null)}
              >
                <GripVertical />
              </span>
            ) : (
              <span className="drag-handle off" aria-hidden="true" />
            )}
            {kids.length > 0 ? (
              <button
                type="button"
                className="quiet catalog-twist"
                aria-expanded={isOpen}
                aria-label={`${isOpen ? "Hide" : "Show"} the ${kids.length} part${kids.length === 1 ? "" : "s"} of ${node.title}`}
                onClick={() => setShut((s) => (s.has(node.id) ? new Set([...s].filter((id) => id !== node.id)) : new Set([...s, node.id])))}
              >
                {isOpen ? <ChevronDown aria-hidden="true" /> : <ChevronRight aria-hidden="true" />}
              </button>
            ) : (
              <span className="catalog-twist" aria-hidden="true" />
            )}
            <button
              type="button"
              className="catalog-pick"
              aria-current={node.id === selected ? "true" : undefined}
              aria-keyshortcuts={movable ? "Alt+ArrowUp Alt+ArrowDown" : undefined}
              onClick={() => onSelect(node.id)}
              onKeyDown={onKey}
            >
              <span className="catalog-kind">{KIND_NAME[node.kind]}</span> <span className="catalog-title">{node.title}</span>
            </button>
            <span className={node.published ? "pill tone-ok" : "pill"}>{node.published ? "Live" : "Draft"}</span>
            {missing ? <span className="pill catalog-missing">Hinglish missing</span> : null}
            {movable ? (
              <span className="catalog-arrows">
                <button type="button" className="quiet" aria-label={`Move ${node.title} up`} disabled={index === 0} onClick={() => void onReorder(list, index, index - 1)}>
                  <ArrowUp aria-hidden="true" />
                </button>
                <button type="button" className="quiet" aria-label={`Move ${node.title} down`} disabled={index === list.length - 1} onClick={() => void onReorder(list, index, index + 1)}>
                  <ArrowDown aria-hidden="true" />
                </button>
              </span>
            ) : null}
          </div>
          {kids.length > 0 && isOpen ? <ul className="catalog-list">{rows(kids, depth + 1, node.id)}</ul> : null}
        </li>
      );
    });
  };

  const group = (kind: "hub" | "course" | "sheet", title: string, empty: string) => {
    const list = roots.filter((n) => n.kind === kind);
    return (
      <section className="catalog-group" aria-label={title}>
        <h3>{title}</h3>
        {list.length === 0 ? <p className="notice">{empty}</p> : <ul className="catalog-list">{rows(list, 0, `root:${kind}`)}</ul>}
      </section>
    );
  };

  return (
    <nav className="catalog-tree" aria-label="Catalog parts">
      {group("hub", "Hubs and roadmaps", "No hub yet: a hub is the Courses page with its roadmaps as tabs.")}
      {group("course", "Courses", "No course yet.")}
      {group("sheet", "Sheets", "No sheet yet.")}
    </nav>
  );
}

// --- the editor ----------------------------------------------------------------------------------------------------

interface Texts {
  title: string;
  subtitle: string;
  body: string;
  faq: CatalogFaq[];
}
const NO_TEXT: Texts = { title: "", subtitle: "", body: "", faq: [] };

function NodeEditor({
  api,
  client,
  can,
  catalog,
  node,
  kind,
  parentId,
  onOpen,
  onSaid,
  onGone,
}: {
  api: LearnAdminApi;
  client: ConsoleClient;
  can: ContentCan;
  catalog: StaffCatalog;
  node: StaffNode | null;
  kind: CatalogKind;
  parentId: string | null;
  onOpen: (next: Editing) => void;
  onSaid: (line: string) => void;
  onGone: () => void;
}) {
  const queryClient = useQueryClient();
  const id = useId();
  const base: TextLanguage = node?.textLanguage ?? "en";
  const [textLanguage, setTextLanguage] = useState<TextLanguage>(base);
  const [lang, setLang] = useState<TextLanguage>(base);
  const meta0 = (node?.meta ?? {}) as Record<string, unknown>;
  const [texts, setTexts] = useState<Record<TextLanguage, Texts>>(() => {
    const own: Texts = { title: node?.title ?? "", subtitle: node?.subtitle ?? "", body: node?.body ?? "", faq: [...((meta0["faq"] as CatalogFaq[] | undefined) ?? [])] };
    const t = node?.translations[other(base)];
    const theirs: Texts = { title: t?.title ?? "", subtitle: t?.subtitle ?? "", body: t?.body ?? "", faq: [...(t?.faq ?? [])] };
    return { [base]: own, [other(base)]: theirs } as Record<TextLanguage, Texts>;
  });
  const [slug, setSlug] = useState(node?.slug ?? "");
  // As stored (the API normalised it); the fields show each missing key's default. The FAQ is edited with the text.
  const [meta, setMeta] = useState<Record<string, unknown>>(() => {
    const { faq: _faq, ...rest } = meta0;
    return kind === "sheet" && rest["levels"] === undefined ? { ...rest, levels: SHEET_LEVELS } : rest;
  });
  const parent = parentId === null ? null : (catalog.nodes.find((n) => n.id === parentId) ?? null);
  const owner = ownerOf(catalog, parent);
  // Only what Learn shows: a section takes a stage under a track-bound course or sheet, and is picked by hand under a
  // hand-picked sheet (a module never fills one; the API refuses the rest too).
  const [source, setSource] = useState<Record<string, unknown> | null>(() => {
    if (kind === "course" || kind === "sheet") return node?.source ?? { type: "track", track: "dsa-cp", from: null, to: null };
    if (kind !== "section" && kind !== "subsection") return null;
    const stage = node?.source?.["stage"];
    return owner?.source !== null && typeof stage === "string" ? { stage } : null;
  });
  const [confirmDelete, setConfirmDelete] = useState(false);
  const live = node?.published === true;
  const hasSlug = kind === "hub" || kind === "roadmap" || kind === "course" || kind === "sheet";
  const missingHinglish = textLanguage !== "hi-Latn" && texts["hi-Latn"].title.trim() === "";

  const draft = (): CatalogNodeDraft => {
    const own = texts[textLanguage];
    const theirs = texts[other(textLanguage)];
    const overlay = Object.fromEntries(
      Object.entries({ title: theirs.title.trim(), subtitle: theirs.subtitle, body: theirs.body, faq: theirs.faq.length > 0 ? theirs.faq : undefined }).filter(([, v]) => v !== undefined && v !== ""),
    );
    const withFaq = kind === "course" || kind === "sheet" ? { ...meta, faq: own.faq } : meta;
    return {
      kind,
      parentId,
      slug: hasSlug ? slug.trim() : null,
      textLanguage,
      title: own.title.trim(),
      subtitle: own.subtitle,
      body: own.body,
      translations: Object.keys(overlay).length === 0 ? {} : { [other(textLanguage)]: overlay },
      meta: withFaq,
      source,
    };
  };

  const settle = (saved: StaffNode, line: string) => {
    queryClient.setQueryData<StaffCatalog>(KEY, (t) => (t === undefined ? t : t.nodes.some((n) => n.id === saved.id) ? replaceNode(t, saved) : { ...t, nodes: [...t.nodes, saved], missing: missingWith(t.missing, saved) }));
    onSaid(line);
  };
  const stale = (error: unknown) => {
    if (isStale(error)) void queryClient.invalidateQueries({ queryKey: KEY });
  };
  const save = useMutation({
    mutationFn: () => (node === null ? api.createCatalogNode(draft()) : api.saveCatalogNode(node.id, draft(), node.version)),
    onSuccess: (saved) => {
      settle(saved, `${saved.title}: saved.`);
      if (node === null) onOpen({ mode: "node", id: saved.id });
    },
    onError: stale,
  });
  const publish = useMutation({
    mutationFn: (on: boolean) => api.publishCatalogNode(node!.id, on, node!.version),
    onSuccess: (saved) => settle(saved, `${saved.title}: ${saved.published ? "published, learners see it now" : "hidden from learners"}.`),
    onError: stale,
  });
  const remove = useMutation({
    mutationFn: () => api.deleteCatalogNode(node!.id),
    onSuccess: () => {
      onSaid(`${node!.title}: deleted.`);
      onGone();
      void queryClient.invalidateQueries({ queryKey: KEY });
    },
  });
  const busy = save.isPending || publish.isPending || remove.isPending;
  const problem = [save, publish, remove].find((m) => m.isError);

  const setText = (patch: Partial<Texts>) => setTexts((t) => ({ ...t, [lang]: { ...t[lang], ...patch } }));
  const text = texts[lang];
  const submit = (event: FormEvent) => {
    event.preventDefault();
    save.mutate();
  };
  const field = (name: string) => `${id}-${name}`;
  const title = node === null ? `New ${KIND_NAME[kind].toLowerCase()}${parent === null ? "" : ` in ${parent.title}`}` : node.title;
  const childKind = CHILD_KIND[kind];

  return (
    <div className="catalog-editor">
      <form onSubmit={submit} aria-labelledby={field("title-head")}>
        <div className="bar">
          <h3 id={field("title-head")} tabIndex={-1}>
            <span className="catalog-kind">{KIND_NAME[kind]}</span> {title}
          </h3>
          {node !== null ? <span className={live ? "pill tone-ok" : "pill"}>{live ? "Live" : "Draft"}</span> : null}
        </div>
        {live ? <p className="notice">Learners see this now: saving changes what they see at once.</p> : null}

        <div className="catalog-lang">
          <Seg
            label="Language of these words"
            value={lang}
            onChange={setLang}
            items={(["en", "hi-Latn"] as const).map((l) => ({ id: l, label: `${LANG_NAME[l]}${l === textLanguage ? " (base)" : ""}` }))}
          />
          {missingHinglish ? <span className="pill catalog-missing">Hinglish missing</span> : null}
          {node === null ? (
            <label>
              Written first in
              <select value={textLanguage} onChange={(e) => setTextLanguage(e.target.value as TextLanguage)}>
                <option value="en">English</option>
                <option value="hi-Latn">Hinglish</option>
              </select>
            </label>
          ) : null}
        </div>

        <label>
          Title{lang === textLanguage ? "" : ` in ${LANG_NAME[lang]}`}
          <input value={text.title} onChange={(e) => setText({ title: e.target.value })} maxLength={CATALOG_LIMITS.title} required={lang === textLanguage} lang={lang === "hi-Latn" ? "hi-Latn" : "en"} />
        </label>
        <label>
          {kind === "course" || kind === "sheet" ? "Card line" : "Line under the title"}
          <input value={text.subtitle} onChange={(e) => setText({ subtitle: e.target.value })} maxLength={CATALOG_LIMITS.subtitle} lang={lang === "hi-Latn" ? "hi-Latn" : "en"} />
        </label>
        {kind === "course" || kind === "sheet" ? (
          <>
            <label>
              About (Markdown)
              <textarea value={text.body} onChange={(e) => setText({ body: e.target.value })} rows={5} maxLength={CATALOG_LIMITS.body} lang={lang === "hi-Latn" ? "hi-Latn" : "en"} />
            </label>
            <FaqList faq={text.faq} lang={lang} onChange={(faq) => setText({ faq })} />
          </>
        ) : null}

        {hasSlug ? (
          <label>
            Address
            <span className="catalog-slug">
              <span aria-hidden="true">{kind === "sheet" ? "sheet/" : kind === "course" ? "course/" : ""}</span>
              <input value={slug} onChange={(e) => setSlug(e.target.value)} pattern="[a-z0-9][a-z0-9\-]{0,40}" maxLength={41} required aria-describedby={field("slug-note")} />
            </span>
            <span id={field("slug-note")} className="notice">
              Small letters, numbers and dashes. A course whose address ends in -cpp, -java or -python shows that language's code.
            </span>
          </label>
        ) : null}

        <MetaFields kind={kind} meta={meta} onChange={setMeta} id={id} />
        <SourceFields kind={kind} source={source} onChange={setSource} catalog={catalog} client={client} id={id} owner={owner} />

        {problem !== undefined ? (
          <p className="error" role="alert">
            {failure(problem.error, "That did not save; try again.")}
          </p>
        ) : null}
        <div className="row catalog-actions">
          <Gate type="submit" className="primary" allowed={changeAllowed(can, live)} needs={live ? NEEDS.publish : NEEDS_DRAFT} disabled={busy}>
            <Save aria-hidden="true" /> {node === null ? `Make ${KIND_NAME[kind].toLowerCase()}` : "Save"}
          </Gate>
          {node !== null ? (
            <Gate allowed={can.publish} needs={NEEDS.publish} disabled={busy} onClick={() => publish.mutate(!live)}>
              {live ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />} {live ? "Unpublish" : "Publish"}
            </Gate>
          ) : null}
          {node !== null && childKind !== undefined && CATALOG_PARENTS[childKind].includes(kind) ? (
            <Gate allowed={draftAllowed(can)} needs={NEEDS_DRAFT} onClick={() => onOpen({ mode: "new", kind: childKind, parentId: node.id })}>
              <Plus aria-hidden="true" /> Add {KIND_NAME[childKind].toLowerCase()}
            </Gate>
          ) : null}
          <span className="spacer" />
          {node !== null ? (
            confirmDelete ? (
              <span className="row catalog-confirm" role="group" aria-label="Delete for good">
                <span>Delete {node.title} and everything under it?</span>
                <button type="button" className="danger" disabled={busy} onClick={() => remove.mutate()}>
                  Delete
                </button>
                <button type="button" onClick={() => setConfirmDelete(false)}>
                  Keep
                </button>
              </span>
            ) : (
              <Gate allowed={can.publish} needs={`${NEEDS.publish} (content:delete)`} className="quiet" onClick={() => setConfirmDelete(true)}>
                <Trash2 aria-hidden="true" /> Delete
              </Gate>
            )
          ) : null}
        </div>
      </form>

      {node !== null && node.parentId !== null ? <MoveTo key={`move:${node.id}:${node.version}`} api={api} can={can} catalog={catalog} node={node} onSaid={onSaid} /> : null}
      {node !== null && kind === "step" ? <CardsEditor key={`cards:${node.id}`} api={api} can={can} catalog={catalog} step={node} onSaid={onSaid} /> : null}
      {node !== null && (kind === "section" || kind === "subsection") && node.source === null && owner !== null && owner.source === null ? (
        <ItemsEditor key={`items:${node.id}`} api={api} client={client} can={can} catalog={catalog} node={node} onSaid={onSaid} />
      ) : null}
    </div>
  );
}

function FaqList({ faq, lang, onChange }: { faq: readonly CatalogFaq[]; lang: TextLanguage; onChange: (faq: CatalogFaq[]) => void }) {
  return (
    <fieldset className="catalog-faq">
      <legend>Questions and answers ({LANG_NAME[lang]})</legend>
      {faq.length === 0 ? <p className="notice">None yet.</p> : null}
      {faq.map((f, i) => (
        <div key={i} className="catalog-faq-row">
          <label>
            Question {i + 1}
            <input value={f.q} maxLength={CATALOG_LIMITS.faqQuestion} required onChange={(e) => onChange(faq.map((x, j) => (j === i ? { ...x, q: e.target.value } : x)))} />
          </label>
          <label>
            Answer {i + 1}
            <textarea value={f.a} rows={2} maxLength={CATALOG_LIMITS.faqAnswer} required onChange={(e) => onChange(faq.map((x, j) => (j === i ? { ...x, a: e.target.value } : x)))} />
          </label>
          <button type="button" className="quiet" aria-label={`Remove question ${i + 1}`} onClick={() => onChange(faq.filter((_, j) => j !== i))}>
            <Trash2 aria-hidden="true" />
          </button>
        </div>
      ))}
      {faq.length < CATALOG_LIMITS.faq ? (
        <button type="button" onClick={() => onChange([...faq, { q: "", a: "" }])}>
          <Plus aria-hidden="true" /> Add a question
        </button>
      ) : null}
    </fieldset>
  );
}

function MetaFields({ kind, meta, onChange, id }: { kind: CatalogKind; meta: Record<string, unknown>; onChange: (meta: Record<string, unknown>) => void; id: string }) {
  const set = (key: string, value: unknown) => onChange({ ...meta, [key]: value });
  if (kind === "hub")
    return (
      <label>
        Tab icon (a lucide name, optional)
        <input value={(meta["icon"] as string | null) ?? ""} onChange={(e) => set("icon", e.target.value === "" ? null : e.target.value)} maxLength={40} />
      </label>
    );
  if (kind === "step")
    return (
      <fieldset className="catalog-meta">
        <legend>On the timeline</legend>
        <label className="check">
          <input type="checkbox" checked={meta["optional"] === true} onChange={(e) => set("optional", e.target.checked)} /> Optional step
        </label>
        <label>
          Badge
          <select value={(meta["badge"] as string | null) ?? ""} onChange={(e) => set("badge", e.target.value === "" ? null : e.target.value)}>
            <option value="">None</option>
            <option value="plus">Plus</option>
          </select>
        </label>
      </fieldset>
    );
  if (kind !== "course" && kind !== "sheet") return null;
  const stats = (meta["stats"] as { minutes: number | null } | undefined) ?? { minutes: null };
  const levels = (meta["levels"] as { tier: 1 | 2 | 3; label: string; difficulties: string[] }[] | undefined) ?? [];
  const setLevel = (tier: 1 | 2 | 3, patch: Partial<{ label: string; difficulties: string[] }>) => {
    const at = levels.find((l) => l.tier === tier) ?? { tier, label: "", difficulties: [] };
    const next = { ...at, ...patch };
    set("levels", [...levels.filter((l) => l.tier !== tier), next].filter((l) => l.label.trim() !== "").sort((a, b) => a.tier - b.tier));
  };
  return (
    <fieldset className="catalog-meta">
      <legend>Its card</legend>
      <label>
        Chip on the Courses page
        <input value={(meta["group"] as string) ?? ""} list={`${id}-groups`} onChange={(e) => set("group", e.target.value)} maxLength={CATALOG_LIMITS.group} />
        <datalist id={`${id}-groups`}>
          {["track", "lang", "dsa", "cp", "sql", "maths", "data", "systems", "sheet"].map((g) => (
            <option key={g} value={g} />
          ))}
        </datalist>
      </label>
      <label>
        Code language
        <select value={(meta["codeLang"] as string | null) ?? ""} onChange={(e) => set("codeLang", e.target.value === "" ? null : e.target.value)}>
          <option value="">Every language</option>
          {CODE_LANGS.map((l) => (
            <option key={l} value={l}>
              {l === "c" ? "C" : l === "cpp" ? "C++" : l === "java" ? "Java" : l === "python" ? "Python" : "JavaScript"}
            </option>
          ))}
        </select>
      </label>
      <label>
        Cover colour
        <select value={(meta["tone"] as string) ?? "pen"} onChange={(e) => set("tone", e.target.value)}>
          {COVER_TONES.map((t) => (
            <option key={t} value={t}>
              {TONE_NAME[t] ?? t}
            </option>
          ))}
        </select>
      </label>
      <label>
        Cover pattern
        <select value={(meta["motif"] as string) ?? "grid"} onChange={(e) => set("motif", e.target.value)}>
          {COVER_MOTIFS.map((m) => (
            <option key={m} value={m}>
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </option>
          ))}
        </select>
      </label>
      <label>
        Cover corner words
        <input value={(meta["label"] as string) ?? ""} onChange={(e) => set("label", e.target.value)} maxLength={CATALOG_LIMITS.label} />
      </label>
      <label>
        Badge
        <select value={(meta["badge"] as string | null) ?? ""} onChange={(e) => set("badge", e.target.value === "" ? null : e.target.value)}>
          <option value="">None</option>
          {CARD_BADGES.map((b) => (
            <option key={b} value={b}>
              {b === "new" ? "New" : "Popular"}
            </option>
          ))}
        </select>
      </label>
      <label>
        Hours, if not counted (minutes)
        <input
          type="number"
          min={1}
          max={CATALOG_LIMITS.minutes}
          value={stats.minutes ?? ""}
          onChange={(e) => set("stats", { minutes: e.target.value === "" ? null : Math.round(Number(e.target.value)) })}
        />
      </label>
      {kind === "course" ? (
        <label className="check">
          <input type="checkbox" checked={meta["default"] === true} onChange={(e) => set("default", e.target.checked)} /> The course Today follows until a learner opens another
        </label>
      ) : null}
      <label className="check">
        <input type="checkbox" checked={meta["pinnable"] !== false} onChange={(e) => set("pinnable", e.target.checked)} /> Learners may pin it
      </label>
      {kind === "sheet" ? (
        <>
          <label>
            Opens as
            <select value={(meta["opening"] as string) ?? "list"} onChange={(e) => set("opening", e.target.value)}>
              {SHEET_OPENINGS.map((o) => (
                <option key={o} value={o}>
                  {o === "list" ? "List" : "Focus mode"}
                </option>
              ))}
            </select>
          </label>
          <fieldset className="catalog-levels">
            <legend>Levels (progress is shown by these)</legend>
            {([1, 2, 3] as const).map((tier) => {
              const level = levels.find((l) => l.tier === tier);
              return (
                <div key={tier} className="row">
                  <label>
                    Level {tier} name
                    <input value={level?.label ?? ""} maxLength={CATALOG_LIMITS.levelLabel} onChange={(e) => setLevel(tier, { label: e.target.value })} />
                  </label>
                  {(["easy", "medium", "hard"] as const).map((d) => (
                    <label key={d} className="check">
                      <input
                        type="checkbox"
                        checked={level?.difficulties.includes(d) === true}
                        disabled={level === undefined}
                        onChange={(e) => setLevel(tier, { difficulties: e.target.checked ? [...(level?.difficulties ?? []), d] : (level?.difficulties ?? []).filter((x) => x !== d) })}
                      />{" "}
                      {d.charAt(0).toUpperCase() + d.slice(1)}
                    </label>
                  ))}
                </div>
              );
            })}
          </fieldset>
        </>
      ) : null}
    </fieldset>
  );
}

/** What fills it: a track (a course's stages, a sheet's every module), a stage, or a hand-picked list (a sheet's only). */
function SourceFields({
  kind,
  source,
  onChange,
  catalog,
  client,
  id,
  owner,
}: {
  kind: CatalogKind;
  source: Record<string, unknown> | null;
  onChange: (source: Record<string, unknown> | null) => void;
  catalog: StaffCatalog;
  client: ConsoleClient;
  id: string;
  owner: StaffNode | null;
}) {
  const tracks = useQuery({ queryKey: ["prep", "tracks"], queryFn: () => client.prepTracks(), enabled: kind === "course" || kind === "sheet" });
  const stageNames = useMemo(() => {
    const names = new Map<string, string>();
    for (const n of catalog.nodes) {
      const stage = n.kind === "section" ? n.source?.["stage"] : undefined;
      if (typeof stage === "string" && !names.has(stage)) names.set(stage, n.title);
    }
    return names;
  }, [catalog.nodes]);
  const stageOption = (s: string) => (
    <option key={s} value={s}>
      {s}
      {stageNames.has(s) ? `: ${stageNames.get(s)}` : ""}
    </option>
  );
  if (kind === "course" || kind === "sheet") {
    const bound = source !== null;
    const track = (source?.["track"] as string) ?? "dsa-cp";
    const from = (source?.["from"] as string | null) ?? null;
    const to = (source?.["to"] as string | null) ?? null;
    const slugs = [...new Set([track, ...(tracks.data ?? []).map((t) => t.slug)])];
    return (
      <fieldset className="catalog-meta">
        <legend>What fills it</legend>
        <label className="check">
          <input type="radio" name={`${id}-fill`} checked={bound} onChange={() => onChange({ type: "track", track, from: null, to: null })} /> A track, as content publishing fills it
        </label>
        {kind === "sheet" ? (
          <label className="check">
            <input type="radio" name={`${id}-fill`} checked={!bound} onChange={() => onChange(null)} /> Problems and lessons picked by hand, section by section
          </label>
        ) : (
          <p className="notice">A course follows a track&apos;s stages. For problems and lessons picked by hand, make a sheet.</p>
        )}
        {bound ? (
          <div className="row">
            <label>
              Track
              <select value={track} onChange={(e) => onChange({ ...source, track: e.target.value })}>
                {slugs.map((s) => (
                  <option key={s} value={s}>
                    {(tracks.data ?? []).find((t) => t.slug === s)?.title ?? s}
                  </option>
                ))}
              </select>
            </label>
            {kind === "course" ? (
              <>
                <label>
                  From stage
                  <select value={from ?? ""} onChange={(e) => onChange({ ...source, from: e.target.value === "" ? null : e.target.value, to: e.target.value === "" ? null : (to ?? e.target.value) })}>
                    <option value="">Every stage</option>
                    {STAGES.map(stageOption)}
                  </select>
                </label>
                <label>
                  To stage
                  <select value={to ?? ""} disabled={from === null} onChange={(e) => onChange({ ...source, to: e.target.value })}>
                    {from === null ? <option value="">Every stage</option> : null}
                    {STAGES.filter((s) => from === null || Number(s.slice(1)) >= Number(from.slice(1))).map(stageOption)}
                  </select>
                </label>
              </>
            ) : null}
          </div>
        ) : null}
      </fieldset>
    );
  }
  if (kind !== "section" && kind !== "subsection") return null;
  if (owner === null || owner.source === null) {
    return (
      <fieldset className="catalog-meta">
        <legend>What fills it</legend>
        <p className="notice">Problems and lessons picked by hand{owner === null ? "" : `, like the rest of ${owner.title}`}: pick them under this form once it is saved.</p>
      </fieldset>
    );
  }
  if (kind === "subsection") {
    return (
      <fieldset className="catalog-meta">
        <legend>What fills it</legend>
        <p className="notice">
          {owner.title} is filled from its track, which lays out its own sub-sections, so learners do not see this one. Make the sheet hand-picked to use it.
        </p>
      </fieldset>
    );
  }
  const stage = typeof source?.["stage"] === "string" ? (source["stage"] as string) : "";
  return (
    <fieldset className="catalog-meta">
      <legend>What fills it</legend>
      <label>
        Stage of the track
        <select value={stage} required onChange={(e) => onChange(e.target.value === "" ? null : { stage: e.target.value })}>
          <option value="" disabled>
            Choose a stage
          </option>
          {STAGES.map((s) => (
            <option key={s} value={s}>{`Stage ${s}${stageNames.has(s) ? `: ${stageNames.get(s)}` : ""}`}</option>
          ))}
        </select>
      </label>
    </fieldset>
  );
}

/** The course or sheet a section or sub-section belongs to (`parent` is its parent); null for any other parent. */
function ownerOf(catalog: StaffCatalog, parent: StaffNode | null): StaffNode | null {
  if (parent === null) return null;
  if (parent.kind === "course" || parent.kind === "sheet") return parent;
  if (parent.kind !== "section" || parent.parentId === null) return null;
  return ownerOf(catalog, catalog.nodes.find((n) => n.id === parent.parentId) ?? null);
}

/** Under another parent of the kind it goes under (a section to another course or sheet, a step to another roadmap): last there. */
function MoveTo({ api, can, catalog, node, onSaid }: { api: LearnAdminApi; can: ContentCan; catalog: StaffCatalog; node: StaffNode; onSaid: (line: string) => void }) {
  const queryClient = useQueryClient();
  const id = useId();
  const below = useMemo(() => {
    const out = new Set([node.id]);
    for (let grew = true; grew; ) {
      grew = false;
      for (const n of catalog.nodes) if (n.parentId !== null && out.has(n.parentId) && !out.has(n.id)) (out.add(n.id), (grew = true));
    }
    return out;
  }, [catalog.nodes, node.id]);
  const places = catalog.nodes.filter((n) => CATALOG_PARENTS[node.kind].includes(n.kind) && n.id !== node.parentId && !below.has(n.id));
  const [to, setTo] = useState(places[0]?.id ?? "");
  const from = catalog.nodes.find((n) => n.id === node.parentId);
  const target = places.find((n) => n.id === to);
  const moved = useMutation({
    mutationFn: () => api.moveCatalogNode(node.id, to, catalog.nodes.filter((n) => n.parentId === to).length, node.version),
    onSuccess: (saved) => {
      queryClient.setQueryData<StaffCatalog>(KEY, (t) => replaceNode(t, saved));
      onSaid(`${saved.title}: moved under ${target?.title ?? "its new place"}.`);
    },
    onError: (error) => {
      if (isStale(error)) void queryClient.invalidateQueries({ queryKey: KEY });
    },
  });
  if (places.length === 0) return null;
  const live = node.published || from?.published === true || target?.published === true;
  return (
    <section className="catalog-sub" aria-labelledby={`${id}-move`}>
      <h4 id={`${id}-move`}>Move {node.title}</h4>
      <div className="row">
        <label className="grow">
          Under
          <select value={to} onChange={(e) => setTo(e.target.value)}>
            {places.map((p) => (
              <option key={p.id} value={p.id}>
                {KIND_NAME[p.kind]}: {p.title}
              </option>
            ))}
          </select>
        </label>
        <Gate allowed={changeAllowed(can, live)} needs={live ? NEEDS.publish : NEEDS_DRAFT} disabled={moved.isPending || to === ""} onClick={() => moved.mutate()}>
          Move
        </Gate>
      </div>
      {moved.isError ? (
        <p className="error" role="alert">
          {failure(moved.error, "It did not move; try again.")}
        </p>
      ) : null}
    </section>
  );
}

// --- a step's cards ------------------------------------------------------------------------------------------------

type CardDraft = { readonly targetId: string } | { readonly widget: CatalogWidget };

function CardsEditor({ api, can, catalog, step, onSaid }: { api: LearnAdminApi; can: ContentCan; catalog: StaffCatalog; step: StaffNode; onSaid: (line: string) => void }) {
  const queryClient = useQueryClient();
  const id = useId();
  const [cards, setCards] = useState<CardDraft[]>(() =>
    catalog.cards
      .filter((c) => c.stepId === step.id)
      .sort((a, b) => a.position - b.position)
      .map((c): CardDraft => (c.targetId !== null ? { targetId: c.targetId } : { widget: c.widget! })),
  );
  const targets = catalog.nodes.filter((n) => n.kind === "course" || n.kind === "sheet").sort((a, b) => (a.kind === b.kind ? byPosition(a, b) : a.kind.localeCompare(b.kind)));
  const save = useMutation({
    mutationFn: () => api.setStepCards(step.id, cards),
    onSuccess: (saved: readonly StaffCard[]) => {
      queryClient.setQueryData<StaffCatalog>(KEY, (t) => (t === undefined ? t : { ...t, cards: [...t.cards.filter((c) => c.stepId !== step.id), ...saved] }));
      onSaid(`${step.title}: ${saved.length} card${saved.length === 1 ? "" : "s"} saved.`);
    },
  });
  const set = (i: number, card: CardDraft) => setCards(cards.map((c, j) => (j === i ? card : c)));
  return (
    <section className="catalog-sub" aria-labelledby={`${id}-cards`}>
      <h4 id={`${id}-cards`}>Cards on this step</h4>
      {cards.length === 0 ? <p className="notice">No cards yet: add a course, a sheet, or a small box of topics, companies or a link.</p> : null}
      <ol className="catalog-cards">
        {cards.map((card, i) => (
          <li key={i} className="row">
            {"targetId" in card ? (
              <label className="grow">
                Card {i + 1}
                <select value={card.targetId} onChange={(e) => set(i, { targetId: e.target.value })}>
                  {targets.map((t) => (
                    <option key={t.id} value={t.id}>
                      {KIND_NAME[t.kind]}: {t.title}
                      {t.published ? "" : " (draft)"}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <WidgetFields widget={card.widget} index={i} onChange={(widget) => set(i, { widget })} />
            )}
            <button type="button" className="quiet" aria-label={`Move card ${i + 1} up`} disabled={i === 0} onClick={() => setCards(move(cards, i, i - 1))}>
              <ArrowUp aria-hidden="true" />
            </button>
            <button type="button" className="quiet" aria-label={`Move card ${i + 1} down`} disabled={i === cards.length - 1} onClick={() => setCards(move(cards, i, i + 1))}>
              <ArrowDown aria-hidden="true" />
            </button>
            <button type="button" className="quiet" aria-label={`Remove card ${i + 1}`} onClick={() => setCards(cards.filter((_, j) => j !== i))}>
              <Trash2 aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
      {cards.length < CATALOG_LIMITS.cards ? (
        <div className="row">
          <button type="button" disabled={targets.length === 0} onClick={() => setCards([...cards, { targetId: targets[0]!.id }])}>
            <Plus aria-hidden="true" /> A course or sheet
          </button>
          <button type="button" onClick={() => setCards([...cards, { widget: { type: "topics", tags: ["arrays"] } }])}>
            <Plus aria-hidden="true" /> Topics
          </button>
          <button type="button" onClick={() => setCards([...cards, { widget: { type: "companies" } }])}>
            <Plus aria-hidden="true" /> Companies
          </button>
          <button type="button" onClick={() => setCards([...cards, { widget: { type: "link", href: "", label: "" } }])}>
            <Plus aria-hidden="true" /> A link
          </button>
        </div>
      ) : null}
      {save.isError ? (
        <p className="error" role="alert">
          {failure(save.error, "The cards did not save; try again.")}
        </p>
      ) : null}
      <Gate allowed={changeAllowed(can, step.published)} needs={step.published ? NEEDS.publish : NEEDS_DRAFT} disabled={save.isPending} onClick={() => save.mutate()}>
        <Save aria-hidden="true" /> Save cards
      </Gate>
    </section>
  );
}

function WidgetFields({ widget, index, onChange }: { widget: CatalogWidget; index: number; onChange: (widget: CatalogWidget) => void }) {
  if (widget.type === "companies") return <span className="grow">Card {index + 1}: companies (Learn's company list)</span>;
  if (widget.type === "topics")
    return (
      <label className="grow">
        Card {index + 1}: topics (tag words, comma between)
        <input value={widget.tags.join(", ")} onChange={(e) => onChange({ type: "topics", tags: e.target.value.split(",").map((t) => t.trim()).filter((t) => t !== "") })} />
      </label>
    );
  return (
    <span className="grow row">
      <label>
        Card {index + 1}: link words
        <input value={widget.label} maxLength={CATALOG_LIMITS.linkLabel} onChange={(e) => onChange({ ...widget, label: e.target.value })} />
      </label>
      <label>
        Address (https:// or a Learn page)
        <input value={widget.href} maxLength={CATALOG_LIMITS.href} onChange={(e) => onChange({ ...widget, href: e.target.value })} />
      </label>
    </span>
  );
}

// --- a hand-picked section's items ---------------------------------------------------------------------------------

interface ItemRow {
  readonly key: string;
  readonly problemId: string | null;
  readonly lessonId: string | null;
  tier: 1 | 2 | 3 | null;
  video: string;
  links: { href: string; label: string }[];
}

const rowOf = (item: StaffItem, i: number): ItemRow => ({
  key: `${item.problemId ?? item.lessonId}:${i}`,
  problemId: item.problemId,
  lessonId: item.lessonId,
  tier: item.tier,
  video: item.extras.video?.url ?? "",
  links: item.extras.links.map((l) => ({ ...l })),
});

function ItemsEditor({ api, client, can, catalog, node, onSaid }: { api: LearnAdminApi; client: ConsoleClient; can: ContentCan; catalog: StaffCatalog; node: StaffNode; onSaid: (line: string) => void }) {
  const queryClient = useQueryClient();
  const id = useId();
  const [rows, setRows] = useState<ItemRow[]>(() => catalog.items.filter((i) => i.nodeId === node.id).sort((a, b) => a.position - b.position).map(rowOf));
  const [picking, setPicking] = useState(false);
  const problems = useQuery({ queryKey: ["practice", "problems"], queryFn: () => client.practiceProblems(), enabled: rows.length > 0 || picking });
  const lessons = useQuery({ queryKey: ["prep", "lessons"], queryFn: () => client.prepLessons(), enabled: rows.length > 0 || picking });
  const names = useMemo(
    () => new Map([...(problems.data ?? []).map((p) => [`p:${p.id}`, p.title] as const), ...(lessons.data ?? []).map((l) => [`l:${l.id}`, l.title] as const)]),
    [problems.data, lessons.data],
  );
  const save = useMutation({
    mutationFn: () =>
      api.setCatalogItems(
        node.id,
        rows.map((r): CatalogItemDraft => ({
          ...(r.problemId !== null ? { problemId: r.problemId } : { lessonId: r.lessonId! }),
          tier: r.tier,
          extras: { video: r.video.trim() === "" ? null : { url: r.video.trim() }, links: r.links.filter((l) => l.href.trim() !== "" || l.label.trim() !== "") },
        })),
      ),
    onSuccess: (saved) => {
      queryClient.setQueryData<StaffCatalog>(KEY, (t) => (t === undefined ? t : { ...t, items: [...t.items.filter((i) => i.nodeId !== node.id), ...saved] }));
      onSaid(`${node.title}: ${saved.length} item${saved.length === 1 ? "" : "s"} saved.`);
    },
  });
  const set = (i: number, patch: Partial<ItemRow>) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const name = (r: ItemRow) => names.get(r.problemId !== null ? `p:${r.problemId}` : `l:${r.lessonId}`) ?? (r.problemId ?? r.lessonId ?? "");

  return (
    <section className="catalog-sub" aria-labelledby={`${id}-items`}>
      <h4 id={`${id}-items`}>Problems and lessons in {node.title}</h4>
      {rows.length === 0 ? <p className="notice">Nothing picked yet.</p> : null}
      <ol className="catalog-items">
        {rows.map((r, i) => (
          <li key={r.key}>
            <div className="row">
              <span className="pill">{r.problemId !== null ? "Problem" : "Lesson"}</span>
              <span className="grow">{name(r)}</span>
              <label>
                Level
                <select value={r.tier ?? ""} onChange={(e) => set(i, { tier: e.target.value === "" ? null : (Number(e.target.value) as 1 | 2 | 3) })}>
                  <option value="">By difficulty</option>
                  <option value="1">Level 1</option>
                  <option value="2">Level 2</option>
                  <option value="3">Level 3</option>
                </select>
              </label>
              <button type="button" className="quiet" aria-label={`Move ${name(r)} up`} disabled={i === 0} onClick={() => setRows(move(rows, i, i - 1))}>
                <ArrowUp aria-hidden="true" />
              </button>
              <button type="button" className="quiet" aria-label={`Move ${name(r)} down`} disabled={i === rows.length - 1} onClick={() => setRows(move(rows, i, i + 1))}>
                <ArrowDown aria-hidden="true" />
              </button>
              <button type="button" className="quiet" aria-label={`Remove ${name(r)}`} onClick={() => setRows(rows.filter((_, j) => j !== i))}>
                <Trash2 aria-hidden="true" />
              </button>
            </div>
            <details className="catalog-resources">
              <summary>
                Resources{r.video !== "" || r.links.length > 0 ? ` (${(r.video === "" ? 0 : 1) + r.links.length})` : ""}
              </summary>
              <label>
                Video (https://)
                <input value={r.video} type="url" onChange={(e) => set(i, { video: e.target.value })} />
              </label>
              {r.links.map((l, k) => (
                <div key={k} className="row">
                  <label>
                    Link {k + 1} words
                    <input value={l.label} maxLength={CATALOG_LIMITS.linkLabel} onChange={(e) => set(i, { links: r.links.map((x, j) => (j === k ? { ...x, label: e.target.value } : x)) })} />
                  </label>
                  <label className="grow">
                    Link {k + 1} address
                    <input value={l.href} maxLength={CATALOG_LIMITS.href} onChange={(e) => set(i, { links: r.links.map((x, j) => (j === k ? { ...x, href: e.target.value } : x)) })} />
                  </label>
                  <button type="button" className="quiet" aria-label={`Remove link ${k + 1}`} onClick={() => set(i, { links: r.links.filter((_, j) => j !== k) })}>
                    <Trash2 aria-hidden="true" />
                  </button>
                </div>
              ))}
              {r.links.length < CATALOG_LIMITS.links ? (
                <button type="button" onClick={() => set(i, { links: [...r.links, { href: "", label: "" }] })}>
                  <Plus aria-hidden="true" /> Add a link
                </button>
              ) : null}
            </details>
          </li>
        ))}
      </ol>
      <div className="row">
        <button type="button" onClick={() => setPicking(true)} disabled={rows.length >= CATALOG_LIMITS.items}>
          <Search aria-hidden="true" /> Add problems and lessons
        </button>
        <Gate allowed={changeAllowed(can, node.published)} needs={node.published ? NEEDS.publish : NEEDS_DRAFT} disabled={save.isPending} onClick={() => save.mutate()}>
          <Save aria-hidden="true" /> Save items
        </Gate>
      </div>
      {save.isError ? (
        <p className="error" role="alert">
          {failure(save.error, "The items did not save; try again.")}
        </p>
      ) : null}
      {picking ? (
        <Picker
          problems={(problems.data ?? []).map((p) => ({ key: `p:${p.id}`, id: p.id, kind: "problem" as const, title: p.title, note: `${p.difficulty}${p.published ? "" : ", hidden"}` }))}
          lessons={(lessons.data ?? []).map((l) => ({ key: `l:${l.id}`, id: l.id, kind: "lesson" as const, title: l.title, note: `${l.estMinutes} min${l.published ? "" : ", hidden"}` }))}
          loading={problems.isPending || lessons.isPending}
          taken={new Set(rows.map((r) => (r.problemId !== null ? `p:${r.problemId}` : `l:${r.lessonId}`)))}
          room={CATALOG_LIMITS.items - rows.length}
          onClose={() => setPicking(false)}
          onPick={(picked) => {
            setRows([...rows, ...picked.map((p, k): ItemRow => ({ key: `${p.key}:new${rows.length + k}`, problemId: p.kind === "problem" ? p.id : null, lessonId: p.kind === "lesson" ? p.id : null, tier: null, video: "", links: [] }))]);
            setPicking(false);
          }}
        />
      ) : null}
    </section>
  );
}

interface Pickable {
  readonly key: string;
  readonly id: string;
  readonly kind: "problem" | "lesson";
  readonly title: string;
  readonly note: string;
}

function Picker({
  problems,
  lessons,
  loading,
  taken,
  room,
  onClose,
  onPick,
}: {
  problems: readonly Pickable[];
  lessons: readonly Pickable[];
  loading: boolean;
  taken: ReadonlySet<string>;
  room: number;
  onClose: () => void;
  onPick: (picked: readonly Pickable[]) => void;
}) {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<"problem" | "lesson">("problem");
  const [chosen, setChosen] = useState<ReadonlyMap<string, Pickable>>(new Map());
  const words = q.trim().toLowerCase();
  const shown = (kind === "problem" ? problems : lessons).filter((p) => !taken.has(p.key) && (words === "" || p.title.toLowerCase().includes(words))).slice(0, 60);
  const toggle = (p: Pickable) =>
    setChosen((c) => {
      const next = new Map(c);
      if (next.has(p.key)) next.delete(p.key);
      else if (next.size < room) next.set(p.key, p);
      return next;
    });
  return (
    <Drawer label="Add problems and lessons" onClose={onClose}>
      <div className="catalog-picker">
        <h3>Add problems and lessons</h3>
        <Seg
          label="Show"
          value={kind}
          onChange={setKind}
          items={[
            { id: "problem", label: "Problems" },
            { id: "lesson", label: "Lessons" },
          ]}
        />
        <label>
          Search by title
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        {loading ? (
          <SkeletonRows rows={5} columns={2} label="Loading problems and lessons…" />
        ) : shown.length === 0 ? (
          <p className="notice">Nothing matches.</p>
        ) : (
          <ul className="catalog-pick-list">
            {shown.map((p) => (
              <li key={p.key}>
                <label className="check">
                  <input type="checkbox" checked={chosen.has(p.key)} onChange={() => toggle(p)} /> {p.title} <span className="notice">{p.note}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
        <div className="row">
          <button type="button" className="primary" disabled={chosen.size === 0} onClick={() => onPick([...chosen.values()])}>
            <Plus aria-hidden="true" /> Add {chosen.size === 0 ? "" : chosen.size}
          </button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </Drawer>
  );
}
