import { useEffect, useRef, useState, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, BadgeCheck, CircleCheck, CircleDashed, Pause, Play, Plus, Search } from "lucide-react";
import { useToast } from "@parikshaa/brand/ui";
import type { ConsoleClient } from "../api.ts";
import { careersUrl } from "../hire/hire-links.ts";
import { operatorHire, type HireCompany, type Verification } from "./api.ts";
import { Ask, Box, day, dollars, Head, Loaded, Mono, None, Nums, plural, Tag, Trouble } from "./kit.tsx";

/** Companies that hire: those to be looked at first, and one company with "Is it real?" (B40). */

const SHOW = [
  ["all", "All"],
  ["check", "To check"],
  ["paused", "Paused"],
] as const;
type Show = (typeof SHOW)[number][0];

/** Hiring, on a prepaid plan, with nothing left to send a test with. */
export const outOfTests = (c: HireCompany) => c.suspended === null && c.openJobs > 0 && c.plan?.testsLeft === 0;
const planWords = (c: HireCompany) => (c.plan === null ? "Not billed" : c.plan.mode === "prepaid" ? "Prepaid" : "Invoiced");
/** A careers page as it is read out: without the https. */
const shown = (address: string) => careersUrl(address).replace(/^https?:\/\//, "");
const toCheck = (c: HireCompany) => c.verified === null && c.suspended === null;

function StateTag({ company: c }: { company: HireCompany }) {
  if (c.suspended !== null) return <Tag tone="bad">Paused</Tag>;
  return c.verified === null ? <Tag tone="wait">Waiting for checks</Tag> : <Tag tone="ok">Checked</Tag>;
}

export function Companies({ client, open, onOpen }: { client: ConsoleClient; open: string | null; onOpen: (publicId: string | null) => void }) {
  const companies = useQuery({ queryKey: ["oh", "companies"], queryFn: operatorHire(client).companies, retry: false });
  const [show, setShow] = useState<Show>("all");
  const [find, setFind] = useState("");
  // Back from a company, the reader is where they left the list.
  const left = useRef<string | null>(null);
  useEffect(() => {
    if (open !== null) left.current = open;
    else if (left.current !== null) document.getElementById(`oh-c-${left.current}`)?.focus();
  }, [open]);

  return (
    <Loaded query={companies} label="Loading companies…">
      {(all) => {
        const one = open === null ? undefined : all.find((c) => c.publicId === open);
        if (one !== undefined) return <Company key={one.publicId} client={client} company={one} onBack={() => onOpen(null)} />;
        const q = find.trim().toLowerCase();
        const rows = all.filter((c) => (show === "all" || (show === "check" ? toCheck(c) : c.suspended !== null)) && (q === "" || c.name.toLowerCase().includes(q) || c.publicId.toLowerCase().includes(q) || c.place.city.toLowerCase().includes(q)));
        return (
          <>
            <Head title="Hiring companies" />
            <div className="oh-tools">
              <label className="oh-find">
                <Search aria-hidden="true" />
                <span className="visually-hidden">Company, Company ID or city</span>
                <input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Company, Company ID or city" autoComplete="off" />
              </label>
              <div className="oh-seg" role="group" aria-label="Which">
                {SHOW.map(([id, label]) => (
                  <button key={id} type="button" aria-pressed={show === id} onClick={() => setShow(id)}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            {rows.length === 0 ? (
              <None>{all.length === 0 ? "No company hires here yet." : "No company here."}</None>
            ) : (
              <section className="oh-box oh-tw">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Company</th>
                      <th scope="col">State</th>
                      <th scope="col" className="oh-o1">Plan</th>
                      <th scope="col" className="oh-rt oh-o2">Open jobs</th>
                      <th scope="col" className="oh-rt oh-o3">Tests, 30 days</th>
                      <th scope="col" className="oh-rt oh-o1">Tests left</th>
                      <th scope="col" className="oh-rt oh-o1">AI this month</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((c) => (
                      <tr key={c.publicId}>
                        <td>
                          <span className="oh-pn">
                            <Mono name={c.name} />
                            <span>
                              <button type="button" className="crumb oh-nm" id={`oh-c-${c.publicId}`} onClick={() => onOpen(c.publicId)}>
                                {c.name}
                              </button>
                              <span className="oh-mut">{c.place.city === "" ? c.publicId : `${c.publicId}, ${c.place.city}`}</span>
                            </span>
                          </span>
                        </td>
                        <td>
                          <StateTag company={c} />
                        </td>
                        <td className="oh-o1">{planWords(c)}</td>
                        <td className="oh-rt oh-o2">{c.openJobs}</td>
                        <td className="oh-rt oh-o3">{c.tests30d.toLocaleString("en-IN")}</td>
                        <td className={`oh-rt oh-o1${outOfTests(c) ? " oh-out" : ""}`}>{c.plan?.testsLeft == null ? <span className="oh-mut">No limit</span> : c.plan.testsLeft.toLocaleString("en-IN")}</td>
                        <td className="oh-rt oh-o1">{dollars(c.modelCostMicroUsd)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            )}
          </>
        );
      }}
    </Loaded>
  );
}

function Company({ client, company: c, onBack }: { client: ConsoleClient; company: HireCompany; onBack: () => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);
  const [asking, setAsking] = useState<"pause" | "unverify" | "tests" | "address" | null>(null);
  const done = async (message: string) => {
    await Promise.all([queryClient.invalidateQueries({ queryKey: ["oh"] }), queryClient.invalidateQueries({ queryKey: ["operator-companies"] })]);
    setAsking(null);
    toast(message, "success");
  };
  const api = operatorHire(client);
  const pause = useMutation({ mutationFn: (reason: string) => client.suspendOrg(c.publicId, reason), onSuccess: () => done(`${c.name} is paused`) });
  const field = useRef<HTMLInputElement>(null);
  const [address, setAddress] = useState("");
  const move = useMutation({ mutationFn: (reason: string) => api.readdress(c.publicId, address.trim(), reason), onSuccess: (now) => done(`The careers page is at ${now.address} now`) });
  /** The address being freed, once the operator has been asked. */
  const [leaving, setLeaving] = useState<string | null>(null);
  const free = useMutation({ mutationFn: ({ from, reason }: { from: string; reason: string }) => api.freeAddress(c.publicId, from, reason), onSuccess: async (now) => {
      await done(`${now.address} is free`);
      setLeaving(null);
    } });
  const sound = c.verified !== null && c.suspended === null;
  // An address opens while its company is checked (migration 0162); else the Company ID does.
  const at = c.verified === null ? c.publicId : (c.place.address ?? c.publicId);
  const [tests, setTests] = useState("100");
  const wanted = Number(tests);
  const add = useMutation({ mutationFn: (note: string) => client.grantOrgCredits(c.publicId, wanted, note), onSuccess: () => done(`${c.name} has ${wanted.toLocaleString("en-IN")} more tests`) });
  const resume = useMutation({ mutationFn: () => client.resumeOrg(c.publicId), onSuccess: () => done(`${c.name} is open again`) });
  const unverify = useMutation({ mutationFn: (reason: string) => api.unverify(c.publicId, reason), onSuccess: () => done(`${c.name} is no longer marked as checked`) });
  const close = () => {
    setAsking(null);
    pause.reset();
    unverify.reset();
    add.reset();
    move.reset();
    free.reset();
    setLeaving(null);
    setAddress("");
  };
  return (
    <>
      <div>
        <button type="button" className="quiet oh-back" onClick={onBack}>
          <ArrowLeft aria-hidden="true" />
          Hiring companies
        </button>
      </div>
      <div className="oh-box oh-chh">
        <Mono name={c.name} large />
        <div className="oh-grow">
          <h2 ref={title} tabIndex={-1}>
            {c.name}
          </h2>
          <p>{[c.publicId, c.place.city, c.place.people === null ? "" : `about ${plural(c.place.people, "person", "people")}`].filter((x) => x !== "").join(", ")}</p>
        </div>
        <StateTag company={c} />
        {c.suspended === null ? (
          <button type="button" className="secondary" onClick={() => setAsking("pause")}>
            <Pause aria-hidden="true" />
            Pause
          </button>
        ) : (
          <button type="button" disabled={resume.isPending} onClick={() => resume.mutate()}>
            <Play aria-hidden="true" />
            Open again
          </button>
        )}
        {c.suspended === null ? null : (
          <p className="oh-wide">
            Paused {day(c.suspended.at)}: {c.suspended.reason}
          </p>
        )}
        <Trouble error={resume.error} />
      </div>
      <Nums
        of={[
          [c.openJobs, "open jobs"],
          [c.applications30d.toLocaleString("en-IN"), "applied, 30 days"],
          [c.tests30d.toLocaleString("en-IN"), "tests, 30 days"],
          [c.hired, "hired"],
          [dollars(c.modelCostMicroUsd), "AI this month"],
        ]}
      />
      <Box
        title="Plan and limits"
        {...(c.plan?.mode === "prepaid"
          ? {
              right: (
                <button type="button" className="secondary" onClick={() => setAsking("tests")}>
                  <Plus aria-hidden="true" />
                  Add tests
                </button>
              ),
            }
          : {})}
      >
        <ul className="oh-chks">
          <Fact name="Pays for tests">{c.plan === null ? "Not billed" : `${planWords(c)}, ₹${(c.plan.pricePaise / 100).toLocaleString("en-IN")} each before GST`}</Fact>
          <Fact name="Tests left">{c.plan?.testsLeft == null ? "No limit" : c.plan.testsLeft.toLocaleString("en-IN")}</Fact>
          <Fact name="Most the AI may cost in a month, set by their owner">{c.aiCapMicroUsd === null ? "Not set" : dollars(c.aiCapMicroUsd)}</Fact>
          <Fact name="In a test or an AI interview now">{c.inTests + c.inAiInterviews}</Fact>
        </ul>
      </Box>
      <Box
        title="Careers page"
        {...(c.verified === null
          ? {}
          : {
              right: (
                <button type="button" className="secondary" onClick={() => setAsking("address")}>
                  Change it
                </button>
              ),
            })}
      >
        <p className="oh-line">
          {c.suspended !== null ? (
            // Paused, no page of theirs opens, by an address or by the Company ID: nothing to press.
            shown(at)
          ) : (
            <a href={careersUrl(at)} target="_blank" rel="noreferrer">
              {shown(at)}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          )}
        </p>
        {c.place.address === null ? <p className="oh-line oh-mut">{c.suspended !== null ? "It opens nothing while they are paused." : c.verified === null ? "It opens by their Company ID. They can have an address of their own once they are checked: a name nobody has checked could be someone else's." : "They have not picked an address of their own, so it opens by their Company ID."}</p> : null}
        {c.place.address !== null && !sound ? (
          <p className="oh-line oh-free">
            <span>
              Their address is <b>{c.place.address}</b>. It opens nothing while they are {c.verified === null ? "not checked" : "paused"}.
            </span>{" "}
            <button type="button" className="secondary" onClick={() => setLeaving(c.place.address)}>
              Free {c.place.address}
            </button>
          </p>
        ) : null}
        {c.place.older.map((old) => (
          <p key={old} className="oh-line oh-free">
            <span>
              {sound ? "This opens the same page: " : "Also theirs: "}
              <b>{old}</b>
            </span>{" "}
            <button type="button" className="secondary" onClick={() => setLeaving(old)}>
              Free {old}
            </button>
          </p>
        ))}
      </Box>
      {c.verified === null ? <IsItReal client={client} company={c} onDone={() => done(`${c.name} is checked. They can hire without the limits now.`)} /> : <Checked company={c} at={c.verified.at} onTakeBack={() => setAsking("unverify")} />}
      {asking === "pause" ? (
        <Ask title={`Pause ${c.name}?`} why="Why (the owner is told)" go="Pause" pending={pause.isPending} error={pause.error} onGo={(reason) => pause.mutate(reason)} onClose={close}>
          <p>Their job pages close, their team cannot sign in, and their mail to candidates waits.</p>
        </Ask>
      ) : null}
      {asking === "tests" ? (
        <Ask title={`Add tests for ${c.name}`} start={field} why="What they are for (it is on their account)" go="Add them" pending={add.isPending} danger={false} whole={wanted >= 1 && wanted <= 100_000 && Number.isInteger(wanted)} error={add.error} onGo={(note) => add.mutate(note)} onClose={close}>
          <label className="oh-f">
            <span>How many tests</span>
            <input ref={field} type="number" min={1} max={100000} step={1} value={tests} onChange={(e) => setTests(e.target.value)} />
          </label>
          <p>They are given without payment.</p>
        </Ask>
      ) : null}
      {asking === "address" ? (
        <Ask title={`Change the careers address of ${c.name}`} start={field} why="Why, for the audit log" go="Change it" pending={move.isPending} danger={false} whole={address.trim() !== "" && address.trim().toLowerCase() !== c.place.address} error={move.error} onGo={(reason) => move.mutate(reason)} onClose={close}>
          <label className="oh-f">
            <span>New name, after {shown("")}</span>
            <input ref={field} value={address} onChange={(e) => setAddress(e.target.value)} maxLength={100} autoComplete="off" autoCapitalize="none" spellCheck={false} />
          </label>
          <p>{c.place.address === null ? "Their Company ID keeps opening the same page." : `"${c.place.address}" keeps opening the same company, and nobody else can have it.`}</p>
        </Ask>
      ) : null}
      {leaving !== null ? (
        <Ask title={`Free the address ${leaving}?`} why="Why, for the audit log" go="Free it" pending={free.isPending} error={free.error} onGo={(reason) => free.mutate({ from: leaving, reason })} onClose={close}>
          <p>
            {shown(leaving)} stops working at once, wherever {c.name} has written it. {at === leaving || !sound ? "" : `Their page stays at ${at}. `}Any company we have checked can pick it then, and it does not come back by itself.
          </p>
        </Ask>
      ) : null}
      {asking === "unverify" ? (
        <Ask title={`Take back that ${c.name} is real?`} why="Why, for the audit log" go="Take it back" pending={unverify.isPending} error={unverify.error} onGo={(reason) => unverify.mutate(reason)} onClose={close}>
          <p>The limits for companies we have not checked apply again. Jobs that are open stay open.</p>
        </Ask>
      ) : null}
    </>
  );
}

function Checked({ company, at, onTakeBack }: { company: HireCompany; at: string; onTakeBack: () => void }) {
  const v = company.verification;
  return (
    <Box title="Is it real?" sub={`Checked ${day(at)}`}>
      {v === null ? (
        <p className="oh-line">What was looked at is not on record.</p>
      ) : (
        <ul className="oh-chks">
          <Check ok={v.workEmailMatches} detail={v.website}>
            Work email matches the website
          </Check>
          <Check ok detail={v.registration}>
            GSTIN or CIN found, name matches
          </Check>
          <Check ok={v.linkedin !== null} detail={v.linkedin ?? undefined}>
            LinkedIn page
          </Check>
          <Check ok={v.spokeToOwner}>We spoke to the owner</Check>
        </ul>
      )}
      {v === null || v.note === "" ? null : <p className="oh-line">{v.note}</p>}
      <div className="oh-ft">
        <span className="oh-grow" />
        <button type="button" className="oh-dng" onClick={onTakeBack}>
          Take it back
        </button>
      </div>
    </Box>
  );
}

const Fact = ({ name, children }: { name: string; children: ReactNode }) => (
  <li>
    <span className="oh-grow">{name}</span>
    <b>{children}</b>
  </li>
);

function Check({ ok, detail, children }: { ok: boolean; detail?: string | undefined; children: string }) {
  const Icon = ok ? CircleCheck : CircleDashed;
  return (
    <li className={ok ? "oh-y" : "oh-w"}>
      <Icon aria-hidden="true" />
      <span className="oh-grow">
        {children}
        {detail === undefined ? null : <small>{detail}</small>}
      </span>
      <span className="oh-mut">{ok ? "Done" : "Not done"}</span>
    </li>
  );
}

const EMPTY: Verification = { website: "https://", workEmailMatches: false, registration: "", linkedin: null, spokeToOwner: false, note: "" };

function IsItReal({ client, company, onDone }: { client: ConsoleClient; company: HireCompany; onDone: () => Promise<void> }) {
  const [seen, setSeen] = useState<Verification>(EMPTY);
  const set = <K extends keyof Verification>(key: K, value: Verification[K]) => setSeen((s) => ({ ...s, [key]: value }));
  const verify = useMutation({
    mutationFn: () => operatorHire(client).verify(company.publicId, { ...seen, website: seen.website.trim(), linkedin: seen.linkedin === null || seen.linkedin.trim() === "" ? null : seen.linkedin.trim() }),
    onSuccess: onDone,
  });
  const ready = seen.registration.trim() !== "" && /^https:\/\/.+/.test(seen.website.trim()) && (seen.workEmailMatches || seen.spokeToOwner);
  return (
    <Box title="Is it real?" sub="Write down what you looked at. It is kept with the company.">
      <form
        aria-label="Is it real?"
        onSubmit={(e) => {
          e.preventDefault();
          verify.mutate();
        }}
      >
        <div className="oh-bb">
          <div className="oh-g2">
            <div className="oh-f">
              <label htmlFor="oh-web">Website</label>
              <input id="oh-web" type="url" value={seen.website} maxLength={300} onChange={(e) => set("website", e.target.value)} />
            </div>
            <div className="oh-f">
              <label htmlFor="oh-reg">GSTIN or CIN, in the company's name</label>
              <input id="oh-reg" value={seen.registration} maxLength={40} onChange={(e) => set("registration", e.target.value)} autoComplete="off" spellCheck={false} />
            </div>
          </div>
          <label className="oh-ck">
            <input type="checkbox" checked={seen.workEmailMatches} onChange={(e) => set("workEmailMatches", e.target.checked)} />
            The owner's work email is on the website's own domain
          </label>
          <label className="oh-ck">
            <input type="checkbox" checked={seen.spokeToOwner} onChange={(e) => set("spokeToOwner", e.target.checked)} />
            We spoke to the owner
          </label>
          <div className="oh-f">
            <label htmlFor="oh-li">LinkedIn page, if there is one</label>
            <input id="oh-li" type="url" value={seen.linkedin ?? ""} maxLength={300} placeholder="https://" onChange={(e) => set("linkedin", e.target.value)} />
          </div>
          <div className="oh-f">
            <label htmlFor="oh-note">Note for other operators</label>
            <textarea id="oh-note" rows={2} value={seen.note} maxLength={1000} onChange={(e) => set("note", e.target.value)} />
          </div>
          <p className="oh-mut">Until it is checked: 2 open jobs, 100 applicants a job, no resume downloads, no AI screening or AI interviews, no offers.</p>
          <Trouble error={verify.error} />
        </div>
        <div className="oh-ft">
          <span className="oh-grow oh-mut">{ready ? "" : "Needs the website, a GSTIN or CIN, and one of the two boxes."}</span>
          <button type="submit" className="oh-go" disabled={!ready || verify.isPending}>
            <BadgeCheck aria-hidden="true" />
            Mark as checked
          </button>
        </div>
      </form>
    </Box>
  );
}
