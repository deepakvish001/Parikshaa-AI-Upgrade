import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Building2, Flag, MessageSquareText, PartyPopper, Store, Trash2 } from "lucide-react";
import { ConsoleError, type ConsoleClient, type StaffCompany, type StaffExperience, type StarterPack, type StoreItem, type StoreItemDraft, type SuccessStory } from "../api.ts";
import { EmptyState, SkeletonRows } from "./kit.tsx";
import { Gate, NEEDS, type ContentCan } from "./content-kit.tsx";

/** How an interview ended, in words. */
const VERDICT_WORDS: Record<"offer" | "reject" | "waiting", string> = { offer: "Offer", reject: "Not selected", waiting: "Waiting" };

/**
 * Companies, interview experiences and the coin store (ROADMAP §16), for staff.
 * A company's page is counted from reports, so staff add reports — a problem,
 * and the day it was asked — rather than typing in how often. Experiences wait
 * here until someone reads them; publishing one pays its author and reports its
 * problems.
 */

const failure = (error: unknown, fallback: string) =>
  error instanceof ConsoleError ? (error.detail ?? (error.problems[0]?.message ?? fallback)) : fallback;
const today = () => new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(0, 10);

// --- starter packs ------------------------------------------------------------------------------

/** A pack's lessons, problems and track are shown to learners at once: publishing (P06). */
export function StarterPacks({ client, can }: { client: ConsoleClient; can: ContentCan }) {
  const queryClient = useQueryClient();
  const packs = useQuery({ queryKey: ["prep", "starter-packs"], queryFn: () => client.starterPacks() });
  const take = useMutation({
    mutationFn: (name: StarterPack["name"]) => client.importStarterPack(name),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["prep"] });
      void queryClient.invalidateQueries({ queryKey: ["practice", "problems"] });
    },
  });
  if ((packs.data ?? []).length === 0) return null;
  return (
    <section className="card prep-card" aria-label="Starter packs">
      <div className="bar">
        <strong>Starter packs</strong>
      </div>
      <p className="notice">Content to open a site with. Each adds its lessons, problems and a track, once; afterwards they are yours to change or hide.</p>
      <ul className="stack">
        {(packs.data ?? []).map((p) => (
          <li key={p.name} className="row">
            <span>
              <strong>{p.title}</strong> — {p.description}{" "}
              <span className="notice">
                ({p.lessons > 0 ? `${p.lessons} lessons, ` : ""}
                {p.problems} problems)
              </span>
            </span>
            {p.imported ? (
              <span className="notice">Added</span>
            ) : (
              <Gate allowed={can.publish} needs={NEEDS.publish} disabled={take.isPending} onClick={() => take.mutate(p.name)}>
                Add {p.title}
              </Gate>
            )}
          </li>
        ))}
      </ul>
      {take.isSuccess ? (
        <p role="status">
          Added {take.data.problems} problems{take.data.lessons > 0 ? ` and ${take.data.lessons} lessons` : ""}, and the track.
        </p>
      ) : null}
      {take.isError ? <p className="error">{failure(take.error, "That pack could not be added")}</p> : null}
    </section>
  );
}

// --- companies --------------------------------------------------------------------------------

export function Companies({ client, canWrite }: { client: ConsoleClient; canWrite: boolean }) {
  const queryClient = useQueryClient();
  const companies = useQuery({ queryKey: ["prep", "companies"], queryFn: () => client.companies() });
  const problems = useQuery({ queryKey: ["practice", "problems"], queryFn: () => client.practiceProblems() });
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["prep", "companies"] });
  const [name, setName] = useState("");
  const add = useMutation({
    mutationFn: () => client.saveCompany(null, { name: name.trim(), about: "" }),
    onSuccess: () => {
      setName("");
      void refresh();
    },
  });
  const [open, setOpen] = useState<string | null>(null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    add.mutate();
  };
  return (
    <>
      <section className="card prep-card" aria-label="Companies">
        <div className="bar">
          <strong>Companies</strong>
        </div>
        <p className="notice">
          Learners see each company&apos;s problems by how often they were asked in the last 30, 60 and 180 days, counted from these reports and from published interview
          experiences. With Plus on sale, all but the five most asked are Plus. The region puts a company under Global or India in Learn&apos;s company panel.
        </p>
        {canWrite ? (
          <form className="row" aria-label="New company" onSubmit={submit}>
            <label>
              Company name
              <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={120} />
            </label>
            <button type="submit" disabled={add.isPending || name.trim() === ""}>
              Add company
            </button>
          </form>
        ) : null}
        {add.isError ? <p className="error">{failure(add.error, "That company could not be added")}</p> : null}
        {companies.isPending ? (
          <SkeletonRows rows={3} columns={5} />
        ) : (companies.data ?? []).length === 0 ? (
          <EmptyState icon={Building2} compact>
            No companies yet.
          </EmptyState>
        ) : (
          <table>
            <thead>
              <tr>
                <th scope="col">Company</th>
                <th scope="col">Region</th>
                <th scope="col">Reports</th>
                {canWrite ? <th scope="col">Logo</th> : null}
                <th scope="col" />
              </tr>
            </thead>
            <tbody>
              {(companies.data ?? []).map((c) => (
                <tr key={c.id}>
                  <td>
                    {c.name} <span className="notice">/{c.slug}</span>
                  </td>
                  <td>{canWrite ? <RegionPick client={client} company={c} onSaved={() => void refresh()} /> : REGION_WORDS[regionOf(c)]}</td>
                  <td>{c.reports.length}</td>
                  {canWrite ? (
                    <td>
                      <LogoUpload client={client} company={c} />
                    </td>
                  ) : null}
                  <td>
                    <button type="button" className="quiet" onClick={() => setOpen(open === c.id ? null : c.id)} aria-expanded={open === c.id}>
                      {open === c.id ? "Close" : "Reports"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
      {open === null ? null : (
        <CompanyReports
          key={open}
          client={client}
          company={(companies.data ?? []).find((c) => c.id === open)!}
          problems={(problems.data ?? []).map((p) => ({ id: p.id, title: p.title }))}
          canWrite={canWrite}
          onChange={() => void refresh()}
        />
      )}
    </>
  );
}

/** Where a company hires (migration 0100): Learn's practice page shows Global or Indian companies in its panel. */
type CompanyRegion = "global" | "india";
const REGION_WORDS: Record<CompanyRegion, string> = { global: "Global", india: "India" };
/** A company's region; a server before TP1 sends none, which is global. */
const regionOf = (company: StaffCompany): CompanyRegion => ((company as StaffCompany & { readonly region?: CompanyRegion }).region === "india" ? "india" : "global");

/** A company's region, saved as soon as it is picked; what went wrong is said beside it. */
function RegionPick({ client, company, onSaved }: { client: ConsoleClient; company: StaffCompany; onSaved: () => void }) {
  const [region, setRegion] = useState<CompanyRegion>(regionOf(company));
  const save = useMutation({
    mutationFn: (next: CompanyRegion) => client.setCompanyRegion(company, next),
    onSuccess: onSaved,
    onError: () => setRegion(regionOf(company)),
  });
  return (
    <>
      <select
        aria-label={`Region of ${company.name}`}
        value={region}
        disabled={save.isPending}
        onChange={(e) => {
          const next = e.target.value as CompanyRegion;
          setRegion(next);
          save.mutate(next);
        }}
      >
        <option value="global">{REGION_WORDS.global}</option>
        <option value="india">{REGION_WORDS.india}</option>
      </select>
      {save.isError ? (
        <span className="error" role="alert">
          {" "}
          {failure(save.error, "That region could not be saved")}
        </span>
      ) : null}
    </>
  );
}

const LOGO_TYPES = ["image/png", "image/jpeg", "image/webp"];

/** A company's logo: a PNG, JPEG or WebP of at most 100 KB, or none. */
function LogoUpload({ client, company }: { client: ConsoleClient; company: StaffCompany }) {
  const [done, setDone] = useState<string | null>(null);
  const save = useMutation({
    mutationFn: async (file: File | null) => {
      if (file === null) return client.setCompanyLogo(company.id, null);
      if (!LOGO_TYPES.includes(file.type)) throw new Error("A logo is a PNG, JPEG or WebP image");
      if (file.size > 100 * 1024) throw new Error("A logo is at most 100 KB");
      const bytes = new Uint8Array(await file.arrayBuffer());
      let binary = "";
      for (const b of bytes) binary += String.fromCharCode(b);
      return client.setCompanyLogo(company.id, { mime: file.type, data: btoa(binary) });
    },
    onSuccess: (_, file) => setDone(file === null ? "Logo taken away." : "Logo saved."),
  });
  return (
    <div className="row">
      <label className="link-button">
        Upload
        <input
          type="file"
          className="visually-hidden"
          accept={LOGO_TYPES.join(",")}
          aria-label={`Logo for ${company.name}`}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file !== undefined) save.mutate(file);
          }}
        />
      </label>
      <button type="button" className="quiet small" disabled={save.isPending} onClick={() => save.mutate(null)}>
        Remove
      </button>
      {save.isError ? (
        <span className="error" role="alert">
          {save.error instanceof ConsoleError ? failure(save.error, "That logo could not be saved") : (save.error as Error).message}
        </span>
      ) : done === null ? null : (
        <span className="notice" role="status">
          {done}
        </span>
      )}
    </div>
  );
}

function CompanyReports({
  client,
  company,
  problems,
  canWrite,
  onChange,
}: {
  client: ConsoleClient;
  company: StaffCompany;
  problems: readonly { id: string; title: string }[];
  canWrite: boolean;
  onChange: () => void;
}) {
  const [picked, setPicked] = useState<string[]>([]);
  const [day, setDay] = useState(today);
  const report = useMutation({
    mutationFn: () => client.reportProblems(company.id, picked, day),
    onSuccess: () => {
      setPicked([]);
      onChange();
    },
  });
  const remove = useMutation({ mutationFn: (id: string) => client.deleteReport(id), onSuccess: onChange });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    report.mutate();
  };
  return (
    <section className="card prep-card" aria-label={`Reports for ${company.name}`}>
      <div className="bar">
        <strong>{company.name}: reports</strong>
      </div>
      {canWrite ? (
        <form className="stack" aria-label="Report problems" onSubmit={submit}>
          <label>
            Problems asked
            <select multiple value={picked} onChange={(e) => setPicked([...e.target.selectedOptions].map((o) => o.value))} size={Math.min(8, Math.max(3, problems.length))}>
              {problems.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Asked on
            <input type="date" value={day} max={today()} onChange={(e) => setDay(e.target.value)} required />
          </label>
          <div className="row">
            <button type="submit" disabled={picked.length === 0 || report.isPending}>
              Add {picked.length === 0 ? "" : picked.length} report{picked.length === 1 ? "" : "s"}
            </button>
          </div>
          {report.isError ? <p className="error">{failure(report.error, "Those reports could not be added")}</p> : null}
        </form>
      ) : null}
      {company.reports.length === 0 ? (
        <p className="notice">Nothing reported yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th scope="col">Problem</th>
              <th scope="col">Asked on</th>
              <th scope="col">From</th>
              <th scope="col" />
            </tr>
          </thead>
          <tbody>
            {company.reports.map((r) => (
              <tr key={r.id}>
                <td>{r.problemTitle}</td>
                <td>{r.reportedOn}</td>
                <td>{r.source === "staff" ? "Staff" : "An interview experience"}</td>
                <td>
                  {canWrite ? (
                    <button type="button" className="quiet" aria-label={`Remove the report of ${r.problemTitle} on ${r.reportedOn}`} onClick={() => remove.mutate(r.id)}>
                      <Trash2 aria-hidden="true" />
                    </button>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

// --- experiences ---------------------------------------------------------------------------------

const FLAG_WORDS = { fake: "Looks made up", offensive: "Rude or hurtful", wrong_company: "About another company", other: "Something else" } as const;

/** Write-ups learners reported: three reports hold one out of sight until staff keep or remove it. */
export function FlaggedExperiences({ client, canWrite, always = false }: { client: ConsoleClient; canWrite: boolean; /** Say so when there are none, as a page of its own must. */ always?: boolean }) {
  const queryClient = useQueryClient();
  const flagged = useQuery({ queryKey: ["prep", "experience-flags"], queryFn: () => client.flaggedExperiences() });
  const resolve = useMutation({
    mutationFn: ({ id, keep }: { id: string; keep: boolean }) => client.resolveFlags(id, keep),
    onSuccess: () => Promise.all([queryClient.invalidateQueries({ queryKey: ["prep"] }), queryClient.invalidateQueries({ queryKey: ["practice", "social", "summary"] })]),
  });
  if (always && flagged.isPending) return <SkeletonRows rows={3} columns={3} label="Loading reported write-ups…" />;
  if (always && flagged.isError) {
    return (
      <div>
        <p className="error" role="alert">
          {failure(flagged.error, "The reported write-ups could not be read.")} Nothing is lost.
        </p>
        <button type="button" onClick={() => void flagged.refetch()}>
          Try again
        </button>
      </div>
    );
  }
  if (always && flagged.data?.length === 0) {
    return (
      <EmptyState icon={Flag} compact>
        No write-up is reported.
      </EmptyState>
    );
  }
  if ((flagged.data ?? []).length === 0) return null;
  return (
    <section className="card prep-card" aria-label="Reported write-ups">
      <div className="bar">
        <strong>
          <Flag aria-hidden="true" /> Reported write-ups
        </strong>
      </div>
      <p className="notice">Learners reported these. Three reports hold a write-up out of sight until you decide. Keeping it shows it again; removing takes it down for good.</p>
      {resolve.isError ? <p className="error">{failure(resolve.error, "That could not be saved")}</p> : null}
      <ul className="stack experience-queue">
        {(flagged.data ?? []).map(({ experience: e, flags }) => (
          <li key={e.id}>
            <article aria-label={`Reported: ${e.company.name}, ${e.role}, by ${e.author}`}>
              <p>
                <strong>{e.company.name}</strong> · {e.role} · by {e.author} {e.status === "held" ? <span className="pill warn">Held</span> : null}
              </p>
              <ul>
                {flags.map((f, i) => (
                  <li key={i}>
                    {FLAG_WORDS[f.reason]}
                    {f.note === "" ? null : <span className="notice"> — {f.note}</span>}
                  </li>
                ))}
              </ul>
              {canWrite ? (
                <div className="row">
                  <button type="button" disabled={resolve.isPending} onClick={() => resolve.mutate({ id: e.id, keep: true })}>
                    Keep it
                  </button>
                  <button type="button" className="secondary" disabled={resolve.isPending} onClick={() => resolve.mutate({ id: e.id, keep: false })}>
                    Remove it
                  </button>
                </div>
              ) : null}
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Success stories wait here to be read before learners see them. */
export function Stories({ client, canWrite }: { client: ConsoleClient; canWrite: boolean }) {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<SuccessStory["status"]>("pending");
  const list = useQuery({ queryKey: ["prep", "stories", status], queryFn: () => client.stories(status) });
  const decide = useMutation({
    mutationFn: ({ id, to }: { id: string; to: "published" | "rejected" }) => client.decideStory(id, to),
    onSuccess: () => Promise.all([queryClient.invalidateQueries({ queryKey: ["prep", "stories"] }), queryClient.invalidateQueries({ queryKey: ["practice", "social", "summary"] })]),
  });
  return (
    <section className="card prep-card" aria-label="Success stories">
      <div className="bar">
        <strong>Success stories</strong>
        <label>
          Show{" "}
          <select value={status} onChange={(e) => setStatus(e.target.value as SuccessStory["status"])}>
            <option value="pending">Waiting to be read</option>
            <option value="published">Published</option>
            <option value="rejected">Not published</option>
          </select>
        </label>
      </div>
      <p className="notice">How learners got placed, in their words. Anything with someone else&apos;s name, contact details or a salary they may not share should not be published.</p>
      {decide.isError ? <p className="error">{failure(decide.error, "That could not be saved")}</p> : null}
      {list.isError ? (
        <p className="error" role="alert">
          {failure(list.error, "The stories could not be read.")} Nothing is lost.{" "}
          <button type="button" className="secondary" onClick={() => void list.refetch()}>
            Try again
          </button>
        </p>
      ) : list.isPending ? (
        <SkeletonRows rows={3} columns={3} />
      ) : (list.data ?? []).length === 0 ? (
        <EmptyState icon={PartyPopper} compact>
          No stories here yet.
        </EmptyState>
      ) : (
        <ul className="stack experience-queue">
          {(list.data ?? []).map((s) => (
            <li key={s.id}>
              <article aria-label={`${s.company}, ${s.role}, by ${s.authorName}`}>
                <p>
                  <strong>{s.company}</strong> · {s.role} · by {s.authorName}
                </p>
                <p>{s.story}</p>
                {canWrite && s.status === "pending" ? (
                  <div className="row">
                    <button type="button" disabled={decide.isPending} onClick={() => decide.mutate({ id: s.id, to: "published" })}>
                      Publish
                    </button>
                    <button type="button" className="secondary" disabled={decide.isPending} onClick={() => decide.mutate({ id: s.id, to: "rejected" })}>
                      Don&apos;t publish
                    </button>
                  </div>
                ) : null}
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function Experiences({ client, canWrite }: { client: ConsoleClient; canWrite: boolean }) {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<StaffExperience["status"]>("pending");
  const list = useQuery({ queryKey: ["prep", "experiences", status], queryFn: () => client.experiences(status) });
  const decide = useMutation({
    mutationFn: ({ id, to }: { id: string; to: "published" | "rejected" }) => client.decideExperience(id, to),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["prep"] }),
  });
  return (
    <>
      <FlaggedExperiences client={client} canWrite={canWrite} />
      <section className="card prep-card" aria-label="Interview experiences">
        <div className="bar">
          <strong>Interview experiences</strong>
          <label>
            Show{" "}
            <select value={status} onChange={(e) => setStatus(e.target.value as StaffExperience["status"])}>
              <option value="pending">Waiting to be read</option>
              <option value="published">Published</option>
              <option value="rejected">Not published</option>
              <option value="held">Held after reports</option>
            </select>
          </label>
        </div>
        <p className="notice">Publishing pays the author 100 coins and reports the problems its rounds name against the company. Anything with names, contact details or leaked papers should not be published.</p>
        {decide.isError ? <p className="error">{failure(decide.error, "That could not be saved")}</p> : null}
        {list.isPending ? (
          <SkeletonRows rows={3} columns={4} />
        ) : (list.data ?? []).length === 0 ? (
          <EmptyState icon={MessageSquareText} compact>
            No interview write-ups here yet. Learners send them from the practice site; they wait here to be read.
          </EmptyState>
        ) : (
          <ul className="stack experience-queue">
            {(list.data ?? []).map((e) => (
              <li key={e.id}>
                <article aria-label={`${e.company.name}, ${e.role}, by ${e.author}`}>
                  <p>
                    <strong>{e.company.name}</strong> · {e.role} · {e.interviewed} · {VERDICT_WORDS[e.verdict]} · by {e.author}
                  </p>
                  <ol>
                    {e.rounds.map((r, i) => (
                      <li key={i}>
                        <strong>{r.kind}</strong>: {r.asked}
                        {(r.problems ?? []).length === 0 ? null : <span className="notice"> ({r.problems!.map((q) => q.title).join(", ")})</span>}
                      </li>
                    ))}
                  </ol>
                  {e.tips === "" ? null : <p className="notice">Tips: {e.tips}</p>}
                  {canWrite && e.status === "pending" ? (
                    <div className="row">
                      <button type="button" disabled={decide.isPending} onClick={() => decide.mutate({ id: e.id, to: "published" })}>
                        Publish
                      </button>
                      <button type="button" className="secondary" disabled={decide.isPending} onClick={() => decide.mutate({ id: e.id, to: "rejected" })}>
                        Don&apos;t publish
                      </button>
                    </div>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

// --- the coin store -----------------------------------------------------------------------------------

const blank: StoreItemDraft = { title: "", description: "", kind: "digital", plusDays: 0, couponPercent: 0, perMonth: null, priceCoins: 500, stock: null, perLearner: 1, active: true, translations: {} };

/** What coins buy: its words, price, stock and limits, and its order. What was bought is sent from Rewards, where each address read is recorded. */
export function CoinStore({ client, canManage }: { client: ConsoleClient; canManage: boolean }) {
  const queryClient = useQueryClient();
  const items = useQuery({ queryKey: ["prep", "store-items"], queryFn: () => client.storeItems() });
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["prep"] });
  const [draft, setDraft] = useState(blank);
  const [open, setOpen] = useState<StoreItem | null>(null);
  const [said, setSaid] = useState("");
  const start = (item: StoreItem | null) => {
    setOpen(item);
    if (item === null) return setDraft(blank);
    const { id: _, ...rest } = item;
    setDraft(rest);
  };
  const save = useMutation({
    mutationFn: () =>
      client.saveStoreItem(open?.id ?? null, { ...draft, title: draft.title.trim(), plusDays: draft.kind === "plus" ? draft.plusDays : 0, couponPercent: draft.kind === "coupon" ? draft.couponPercent : 0 }),
    onSuccess: () => {
      setSaid(open === null ? "Item added." : "Item saved.");
      start(null);
      void refresh();
    },
  });
  const toggle = useMutation({
    mutationFn: ({ id, ...item }: StoreItem) => client.saveStoreItem(id, { ...item, active: !item.active }),
    onSettled: refresh,
  });
  const order = useMutation({ mutationFn: (ids: readonly string[]) => client.orderStoreItems(ids), onSuccess: () => setSaid("Order saved."), onSettled: refresh });
  const list = items.data ?? [];
  const move = (from: number, by: number) => {
    const ids = list.map((i) => i.id);
    const [id] = ids.splice(from, 1);
    ids.splice(from + by, 0, id!);
    order.mutate(ids);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    save.mutate();
  };
  const wrong = toggle.error ?? order.error;
  return (
    <section className="card prep-card" aria-label="Coin store">
      <div className="bar">
        <strong>Coin store</strong>
      </div>
      <p className="notice">What learners may spend coins on, in this order. A Plus item gives its days of Plus at once; others you send. Accounts spend from 14 days old.</p>
      <p className="notice">Learners buy under Achievements, Rewards, Spend coins, so the Achievements screen and Rewards must be on in Site settings. What they bought, and where it goes, is under Commerce, Rewards, Orders.</p>
      <p role="status" className="notice">
        {said}
      </p>
      {wrong === null ? null : (
        <p className="error" role="alert">
          {failure(wrong, "That could not be saved")}
        </p>
      )}
      {items.isPending ? (
        <SkeletonRows rows={3} columns={4} />
      ) : items.isError ? (
        <p className="error" role="alert">
          {failure(items.error, "The items could not be read. Reload the page to try again.")}
        </p>
      ) : list.length === 0 ? (
        <EmptyState icon={Store} compact>
          Nothing for sale yet.
        </EmptyState>
      ) : (
        <table>
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Price</th>
              <th scope="col">Stock</th>
              <th scope="col">Each</th>
              <th scope="col">On sale</th>
              {canManage ? <th scope="col">Change</th> : null}
            </tr>
          </thead>
          <tbody>
            {list.map((item, i) => (
              <tr key={item.id}>
                <td>
                  {item.title}{" "}
                  {item.kind === "plus" ? (
                    <span className="notice">({item.plusDays} days of Plus)</span>
                  ) : item.kind === "coupon" ? (
                    <span className="notice">({item.couponPercent}% off Plus, for the buyer alone)</span>
                  ) : (
                    <span className="notice">({item.kind})</span>
                  )}
                  {(item.perMonth ?? null) === null ? null : <span className="notice"> · {item.perMonth} a month</span>}
                </td>
                <td>{item.priceCoins.toLocaleString("en-IN")} coins</td>
                <td>{item.stock === null ? "No limit" : item.stock}</td>
                <td>{item.perLearner}</td>
                <td>
                  <input type="checkbox" aria-label={`${item.title} on sale`} checked={item.active} disabled={!canManage || toggle.isPending} onChange={() => toggle.mutate(item)} />
                </td>
                {canManage ? (
                  <td>
                    <div className="row">
                      <button type="button" className="quiet" aria-label={`Move ${item.title} up`} disabled={i === 0 || order.isPending} onClick={() => move(i, -1)}>
                        ↑
                      </button>
                      <button type="button" className="quiet" aria-label={`Move ${item.title} down`} disabled={i === list.length - 1 || order.isPending} onClick={() => move(i, 1)}>
                        ↓
                      </button>
                      <button type="button" className="secondary" aria-label={`Edit ${item.title}`} onClick={() => start(item)}>
                        Edit
                      </button>
                    </div>
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {canManage ? (
        <form key={open?.id ?? "new"} className="stack" aria-label={open === null ? "New item" : `Edit ${open.title}`} onSubmit={submit}>
          <strong>{open === null ? "New item" : `Edit ${open.title}`}</strong>
          <div className="row">
            <label>
              Item
              <input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} required maxLength={120} autoFocus={open !== null} />
            </label>
            <label>
              Kind
              <select value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value as StoreItem["kind"] })}>
                <option value="plus">Days of Plus</option>
                <option value="coupon">Coupon for Plus</option>
                <option value="digital">Digital</option>
                <option value="physical">Posted</option>
              </select>
            </label>
            {draft.kind === "plus" ? (
              <label>
                Days of Plus
                <input type="number" min={1} max={400} value={draft.plusDays} onChange={(e) => setDraft({ ...draft, plusDays: Number(e.target.value) })} />
              </label>
            ) : null}
            {draft.kind === "coupon" ? (
              <label>
                Percent off
                <input type="number" min={1} max={90} value={draft.couponPercent} onChange={(e) => setDraft({ ...draft, couponPercent: Number(e.target.value) })} />
              </label>
            ) : null}
            <label>
              Price in coins
              <input type="number" min={1} value={draft.priceCoins} onChange={(e) => setDraft({ ...draft, priceCoins: Number(e.target.value) })} />
            </label>
            <label>
              Stock (blank: no limit)
              <input type="number" min={0} value={draft.stock ?? ""} onChange={(e) => setDraft({ ...draft, stock: e.target.value === "" ? null : Number(e.target.value) })} />
            </label>
            <label>
              Each learner may buy
              <input type="number" min={1} max={100} value={draft.perLearner} onChange={(e) => setDraft({ ...draft, perLearner: Number(e.target.value) })} />
            </label>
            <label>
              A month (blank: no limit)
              <input type="number" min={1} max={100} value={draft.perMonth ?? ""} onChange={(e) => setDraft({ ...draft, perMonth: e.target.value === "" ? null : Number(e.target.value) })} />
            </label>
          </div>
          <label>
            Description
            <input value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} maxLength={2000} />
          </label>
          <div className="row">
            <button type="submit" disabled={save.isPending || draft.title.trim() === ""}>
              {open === null ? "Add item" : "Save item"}
            </button>
            {open === null ? null : (
              <button type="button" className="secondary" onClick={() => start(null)}>
                Cancel
              </button>
            )}
          </div>
          {save.isError ? (
            <p className="error" role="alert">
              {failure(save.error, "That item could not be saved")}
            </p>
          ) : null}
        </form>
      ) : null}
    </section>
  );
}
