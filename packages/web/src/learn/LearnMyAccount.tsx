import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient, type UseQueryResult } from "@tanstack/react-query";
import { Moon, Sun } from "lucide-react";
import { Empty, Seg } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import type { LearnerPreferences, SignInEnd, SignInMethod } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import { Chevron, Coins, Dated, Download, Info, Monitor, Sliders, Switch, User } from "./account-parts.tsx";
import { AccountApi, useOverview, usePreferences, useSessions, type SavedPreferences, type Sessions } from "./api-account.ts";
import { Box } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, knownLearner, learnKey, Loading, Offline, SignedOut, useAiSoon, useCredits, useLearnData, useLearnQuery, useMe, useOnline, usePlus, useSettings, waitingForNetwork } from "./data.tsx";
import { applyPreferences, deviceSettings } from "./device-prefs.ts";
import { FONT_SIZES, TAB_SIZES } from "./editor-sizes.ts";
import { leaveDevice } from "./ide-desk.ts";
import { CodeXml, Flag, icon, Lock, type LearnIcon } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { NoticeSwitches, PushSwitch, type Choice } from "./notice-settings.tsx";
import { art, PageHead } from "./page-head.tsx";
import { PasswordField } from "./password-field.tsx";
import { screenOn } from "./screen-on.ts";
import type { Tone } from "./screens.ts";
import { useSignOut } from "./sign-out.tsx";
import { D, fill, pick } from "./text.ts";
import "./learn-help.css";
import "./learn-settings.css";

// Lucide's (ISC), drawn here so no older chunk's icon moves (icons.tsx).
const LogOut = icon("log-out", <path d="m16 17 5-5-5-5M21 12H9M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />);
const Mail = icon("mail", <path d="m22 7-8.99 5.73a2 2 0 0 1-2.01 0L2 7M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />);
const Trophy = icon("trophy", <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6m12 5h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22m7-7.34V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0Z" />);

/**
 * The account area (TP5, #78 #80 #81): `account` and its pages below it, with their own menu at the side (a row on a
 * phone).
 *
 * - Overview: who you are, your plan, your purchases (only when there are some), and the danger zone apart.
 * - Preferences: saved with the account as each is changed, so every device follows them (prefs-sync.tsx); the daily
 *   reminder is the practice site's own, and beside it is what else the learner is told of (notice-settings.tsx).
 * - Devices: where you are signed in, each ended from here, and the password. The sign-in history shows only while the
 *   site keeps one: a browser and a system, a time and whether it was this network; never a place or an address.
 * - Privacy and data: who sees what, the download, and deleting the account.
 * - AI credits: only once AI is open (`useAiSoon`), as the launch is free.
 */
const W = {
  menu: "Account pages",
  pages: { "": "Overview", preferences: "Preferences", devices: "Devices", privacy: "Privacy and data", credits: "AI credits" },
  title: "Settings",
  sub: "Preferences, sign-in and your data.",
  synced: "Saved as you change them, and the same on every device you sign in on.",
  out: "Sign out",
  account: "Your account",
  person: "Name",
  email: "Email",
  signIn: "Sign in to see your account",
  missing: "There is no such page",
  missingBody: "Your account's pages are in the menu.",
  plan: "Current plan",
  active: "Active",
  free: "Free",
  freeBody: "Everything that is open now is free for you.",
  plus: "Plus",
  until: "Until",
  noEnd: "No end date",
  dsa: "DSA Pass",
  seePlans: "See plans",
  verified: "Confirmed",
  unverified: "Not confirmed yet",
  joined: "Joined",
  purchases: "Purchase history",
  purchase: "Purchase",
  date: "Date",
  amount: "Amount",
  status: "Status",
  invoice: "Invoice",
  view: "View",
  paid: "Paid",
  refunded: "Refunded",
  danger: "Danger zone",
  delTitle: "Delete your account",
  delBody: "Your name, email, notes and study record are removed for good. This cannot be undone.",
  del: "Delete my account",
  delAsk: "Delete your account for good?",
  delWhat: "Your name and email, notes, lists, plan, progress, coins and reports go now. Code you submitted stays without your name, so the counts on problems stay right. Comments and interview write-ups stay too, without your name. Invoices are kept, as the law asks.",
  delFirst: "Want a copy? Download your data first, under Privacy and data.",
  delType: "Type {email} to go on",
  delGone: "Your account is deleted.",
  delJobs: "If you also use Jobs with this email, your Jobs account stays. Companies stop seeing your Learn record.",
  cancel: "Cancel",
  saved: "Saved",
  saving: "Saving…",
  look: "Look",
  theme: "Theme",
  dark: "Dark",
  light: "Light",
  hideDifficulty: "Hide difficulty tags",
  hideDifficultyHint: "Try each problem without knowing if it is easy or hard.",
  hideCompanies: "Hide company tags",
  hideCompaniesHint: "A problem does not say which companies asked it, on its page or in a list.",
  language: "Language",
  reading: "Lessons and problems in",
  readingHint: "Where a Hinglish version exists. Menus stay in English.",
  code: "Code language",
  codeHint: "A problem opened outside a course starts in it.",
  codeAny: "No choice",
  editor: "Editor",
  font: "Font size",
  px: "{n} px",
  tab: "Tab size",
  tabAuto: "Follow the code",
  spaces: "{n} spaces",
  face: "Font",
  faceLearn: "JetBrains Mono",
  faceSystem: "This device's own",
  colours: "Colours",
  coloursPage: "Same as the page",
  coloursDark: "Always dark",
  reminders: "Reminders",
  remind: "Daily reminder",
  remindHint: "Once a day, only when your plan or your revision has something for you.",
  hour: "At",
  noWay: "This site cannot send reminders yet.",
  unconfirmed: "Except for the daily reminder, these go only to a confirmed email address. Yours is not confirmed yet.",
  sessions: "Signed in now",
  thisDevice: "This device",
  aDevice: "A signed-in device",
  since: "Since",
  end: "Sign out",
  endOf: "Sign out {device}, signed in {when}",
  endOthers: "Sign out everywhere else",
  endedOne: "Signed out there.",
  endedN: "Signed out of {n} other places.",
  onlyHere: "You are signed in only here.",
  history: "Sign-in history",
  historyNote: "Kept for {n} days, then deleted. It shows a browser and a system, never where you were.",
  historyNone: "Nothing yet. Your next sign-in shows here.",
  device: "Device",
  time: "Signed in",
  method: "With",
  network: "Network",
  same: "Same as now",
  other: "Another one",
  now: "How it ended",
  password: "Password",
  current: ["Current password"],
  next: ["New password"],
  change: "Change password",
  changed: "Password changed. Your other devices are signed out.",
  google: "You sign in with Google, so there is no password here to change.",
  wrong: "That is not your current password.",
  weak: "A password is at least 12 characters.",
  tooMany: "Too many tries. Wait a few minutes, then try again.",
  failed: "That did not go through. Nothing is lost; try again.",
  who: "Who can see what",
  whoRows: [
    ["Your notes and lists", "Only you"],
    ["Your email and progress", "You, and this site's team"],
    ["The name you give for a contest", "Anyone who opens that contest's standings"],
    ["Your username", "Others see it on what you post only while your profile is public; until then it says Learner"],
    ["Code you submit", "You, and this site's team; other learners only when you list a solution yourself"],
    ["Reports you send us", "You, and this site's team"],
  ],
  whoProfile: "Your public profile",
  whoProfileOn: "Off until you turn it on",
  openProfile: "Open profile",
  download: "Download my data",
  downloadBody: "One file with your code, notes, progress, orders, reports and more. It also names what is not in it, such as contest reviews, and why. To ask for that, write to us.",
  downloading: "Preparing…",
  downloaded: "Your data is downloaded.",
  downloadMany: "You downloaded it a few times just now. Try again in a while.",
  balance: "Balance",
  creditHistory: "Credit history",
  feature: "For",
  credits: "Credits",
  creditsWord: "credits",
  creditsNone: "No credits used or added yet.",
} as const;

const METHOD: Record<SignInMethod, string> = { password: "Password", google: "Google", signup: "New account", jobs: "From Jobs" };
const END: Record<SignInEnd, string> = { active: "Signed in", signed_out: "Signed out", removed: "Signed out from another device", password_changed: "Password changed", new_sign_in: "Signed in on another device", expired: "Ended by itself" };
const REASON = { monthly: "Monthly credits", purchase: "Bought", grant: "From this site", spend: "Sahayak", refund: "Given back", order_refund: "Order refunded" } as const;

type PageId = keyof typeof W.pages;
const ICONS: Record<PageId, LearnIcon> = { "": User, preferences: Sliders, devices: Monitor, privacy: Lock, credits: Coins };
const isPage = (id: string): id is PageId => Object.hasOwn(W.pages, id);

/** What a failed save says: the few refusals with words of their own, else that it may be tried again. */
const trouble = (error: unknown): string => {
  if (!(error instanceof ApiError)) return W.failed;
  if (error.status === 429) return W.tooMany;
  return error.code === "wrong_password" ? W.wrong : error.code === "weak_password" ? W.weak : W.failed;
};

export function MyAccount({ sub }: LanePageProps) {
  const { signedIn } = useLearnData();
  const soon = useAiSoon();
  const page = sub ?? "";
  const pages = (Object.keys(W.pages) as PageId[]).filter((id) => id !== "credits" || soon === false || page === "credits");
  const known = isPage(page);
  const me = useMe();
  const { leave, dialog } = useSignOut();
  const menu = useRef<HTMLElement>(null);
  useEffect(() => {
    // On a phone the menu is one row that scrolls: show where the learner is in it, without moving the page.
    const row = menu.current;
    const here = row?.querySelector<HTMLElement>("[aria-current]");
    if (row != null && here != null) row.scrollLeft = here.offsetLeft - row.offsetLeft - (row.clientWidth - here.offsetWidth) / 2;
  }, [page, signedIn]);
  return (
    <div className="le-page ls-page">
      <PageHead title={W.title} sub={me.data ? <span className="le-break">{`${me.data.name}, ${me.data.email}`}</span> : W.sub} tone="navy" />
      {!signedIn ? (
        <SignedOut title={W.signIn} />
      ) : (
        <>
          <nav className="le-nav" aria-label={W.menu} ref={menu}>
            {pages.map((id) => {
              const Icon = ICONS[id];
              return (
                <ScreenLink key={id} to={id === "" ? "account" : `account/${id}`} current={id === page} className="le-nav-a">
                  <Icon aria-hidden="true" />
                  {W.pages[id]}
                </ScreenLink>
              );
            })}
            <button type="button" className="le-nav-a" onClick={leave}>
              <LogOut aria-hidden="true" />
              {W.out}
            </button>
          </nav>
          {dialog}
          <div className="le-main">{!known ? <Empty title={W.missing} body={W.missingBody} /> : page === "" ? <Overview /> : page === "preferences" ? <Preferences /> : page === "devices" ? <Devices /> : page === "privacy" ? <Privacy /> : <AiCredits />}</div>
        </>
      )}
    </div>
  );
}

/** Loading, failed and offline, before a page's own data is in; null once it is. */
function before(query: UseQueryResult<unknown>): ReactNode {
  if (query.data !== undefined) return null;
  if (waitingForNetwork(query)) return <Offline waiting />;
  if (query.isPending) return <Loading />;
  return <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} />;
}

function Card({ title, note, children, tone }: { readonly title: string; readonly note?: ReactNode; readonly children: ReactNode; readonly tone?: "red" }) {
  const id = useId();
  return (
    <Box title={title} sub={note} id={id} className={`le-sec${tone === undefined ? "" : " le-danger"}`} flush>
      {children}
    </Box>
  );
}

const money = (paise: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: paise % 100 === 0 ? 0 : 2 }).format(paise / 100);

/* ---------------- overview ---------------- */

/** The confirmation link again, as the shell's banner sends it (LearnApp.tsx). */
function ConfirmEmail() {
  const { client } = useLearnData();
  const online = useOnline();
  const resend = useMutation({ mutationFn: () => client.resendVerification() });
  return (
    <div className="le-confirm">
      {resend.isSuccess ? null : (
        <button type="button" className="ln-btn ln-btn-sm" disabled={!online || resend.isPending} onClick={() => resend.mutate()}>
          {pick(D.resend)}
        </button>
      )}
      <span role="status">{resend.isSuccess ? pick(D.resent) : ""}</span>
      {resend.isError ? (
        <span className="le-bad" role="alert">
          {trouble(resend.error)}
        </span>
      ) : null}
    </div>
  );
}

function Overview() {
  const { site } = useLearn();
  const me = useOverview();
  const plus = usePlus();
  const config = useSettings();
  const orders = useLearnQuery(["orders"], (c) => c.orders());
  const [deleting, setDeleting] = useState(false);
  const wait = before(me);
  if (wait !== null || me.data === undefined) return wait;
  const p = plus.data;
  const bought = (orders.data ?? []).filter((o) => o.status !== "created");
  // A site that sells nothing has everything open: that is Free, whatever `active` says.
  const plan = p?.enabled !== true ? W.free : p.active ? W.plus : p.dsaUntil !== null ? W.dsa : W.free;
  const until = plan === W.plus ? (p?.until ?? null) : (p?.dsaUntil ?? null);
  return (
    <>
      <Card title={W.plan}>
        <div className="ls-pic">
          <img src={art("logo")} alt="" width="112" height="112" />
          <div className="ln-grow">
            <p className="le-name">
              {plan} <span className="le-tag le-tag-ok">{W.active}</span>
            </p>
            <p className="ln-faint">
              {plan === W.free ? (
                W.freeBody
              ) : (
                <>
                  {W.until} {until === null ? W.noEnd : <Dated at={until} />}
                </>
              )}
            </p>
          </div>
          {p?.enabled === true && p.checkout && !p.active ? (
            <a className="ln-btn ln-btn-pri" href={`/practice/${encodeURIComponent(site)}/plus?learn_v2=0`}>
              {W.seePlans}
            </a>
          ) : null}
        </div>
      </Card>
      <Card title={W.account}>
        <div className="ln-card">
          <div className="le-row">
            <b className="ln-grow">{W.person}</b>
            <span className="le-break">{me.data.name}</span>
          </div>
          <div className="le-row">
            <div className="ln-grow">
              <b>{W.email}</b>
              <p className="ln-faint">{me.data.emailVerified ? W.verified : W.unverified}</p>
              {me.data.emailVerified ? null : <ConfirmEmail />}
            </div>
            <span className="le-break">{me.data.email}</span>
          </div>
          <div className="le-row">
            <b className="ln-grow">{W.joined}</b>
            <Dated at={me.data.createdAt} />
          </div>
          {config.features.publicProfile && screenOn(config, "profile") ? (
            <div className="le-row">
              <div className="ln-grow">
                <b>{W.whoProfile}</b>
                <p className="ln-faint">{W.whoProfileOn}</p>
              </div>
              <ScreenLink to="profile" className="ln-btn">
                {W.openProfile}
              </ScreenLink>
            </div>
          ) : null}
        </div>
      </Card>
      {bought.length === 0 ? null : (
        <Card title={W.purchases}>
          <div className="ln-card le-scroll" tabIndex={0} role="region" aria-label={W.purchases}>
            <table className="le-table">
              <thead>
                <tr>
                  {[W.purchase, W.date, W.amount, W.status, W.invoice].map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bought.map((o) => (
                  <tr key={o.id}>
                    <th scope="row">{o.title}</th>
                    <td>
                      <Dated at={o.paidAt ?? o.createdAt} />
                    </td>
                    <td>{money(o.amountPaise)}</td>
                    <td>
                      <span className={`le-tag${o.status === "paid" ? " le-tag-ok" : ""}`}>{o.status === "paid" ? W.paid : W.refunded}</span>
                    </td>
                    <td>
                      {o.invoice === null ? (
                        "–"
                      ) : (
                        <a href={`/practice/${encodeURIComponent(site)}/invoices/${encodeURIComponent(o.invoice)}?learn_v2=0`} aria-label={`${W.view} ${o.invoice}`}>
                          {W.view}
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
      <Card title={W.danger} tone="red">
        <div className="ln-card le-row">
          <div className="ln-grow">
            <b>{W.delTitle}</b>
            <p className="ln-faint">{W.delBody}</p>
          </div>
          <button type="button" className="ln-btn le-btn-red" aria-haspopup="dialog" onClick={() => setDeleting(true)}>
            {W.del}
          </button>
        </div>
      </Card>
      {deleting ? <DeleteAccount email={me.data.email} onClose={() => setDeleting(false)} /> : null}
    </>
  );
}

function DeleteAccount({ email, onClose }: { readonly email: string; readonly onClose: () => void }) {
  const { site, go, notify } = useLearn();
  const { client, token, forget } = useLearnData();
  const queryClient = useQueryClient();
  const online = useOnline();
  const [typed, setTyped] = useState("");
  const remove = useMutation({
    mutationFn: () => client.deleteAccount(),
    onSuccess: () => {
      const learner = knownLearner(queryClient, site, token);
      forget();
      leaveDevice(site, learner);
      go("aaj");
      notify({ tone: "ok", text: W.delGone });
    },
  });
  const ready = typed.trim().toLowerCase() === email.toLowerCase();
  // What becomes of Jobs, said before anything is deleted: the server's word for this learner, or what holds for anyone where it cannot be asked.
  const jobs = useQuery({ queryKey: ["learn", site, token, "jobs-account"], queryFn: () => client.jobsAccount(), retry: false });
  const said = jobs.data?.ifDeleted ?? null;
  return (
    <Dialog label={W.delAsk} onClose={onClose} className="le-dialog" dismissable={!remove.isPending}>
      <form
        className="le-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (ready && !remove.isPending) remove.mutate();
        }}
      >
        <h2 className="ln-h3">{W.delAsk}</h2>
        <p>{W.delWhat}</p>
        {said === null ? null : (
          <>
            <p>{said.en}</p>
            <p lang="hi">{said.hi}</p>
          </>
        )}
        {jobs.isError ? <p>{W.delJobs}</p> : null}
        <p className="ln-faint">{W.delFirst}</p>
        <label className="ln-field">
          <span className="le-break">{fill(W.delType, { email })}</span>
          <input className="ln-input" type="text" autoComplete="off" autoCapitalize="none" spellCheck={false} value={typed} onChange={(event) => setTyped(event.target.value)} />
        </label>
        {remove.isError ? (
          <p className="ln-notice ln-notice-error" role="alert">
            {trouble(remove.error)}
          </p>
        ) : null}
        <div className="le-actions">
          <button type="button" className="ln-btn" onClick={onClose} disabled={remove.isPending}>
            {W.cancel}
          </button>
          <button type="submit" className="ln-btn le-btn-red" disabled={!ready || !online || remove.isPending}>
            {W.del}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

/* ---------------- preferences ---------------- */

function Preferences() {
  const saved = usePreferences();
  const { theme } = useLearn();
  const wait = before(saved);
  if (wait !== null || saved.data === undefined) return wait;
  // First what this device is set to: a size changed in the editor, a language picked on a lesson.
  return <PreferencesForm at={saved.data.updatedAt} start={deviceSettings(saved.data.preferences, theme)} />;
}

/** `at`: when what `start` holds was saved. */
function PreferencesForm({ at, start }: { readonly at: string | null; readonly start: LearnerPreferences }) {
  const { site, setTheme } = useLearn();
  const { client, token } = useLearnData();
  const config = useSettings();
  const online = useOnline();
  const queryClient = useQueryClient();
  const [now, setNow] = useState(start);
  // What `now` was read from; "failed": a save was refused, so what is shown goes back to what is kept.
  const [from, setFrom] = useState(at);
  const key = learnKey(site, "account", "preferences", token);
  const save = useMutation({
    mutationFn: (next: LearnerPreferences) => new AccountApi(client).savePreferences(next),
    // One after the other, so the last change is the one that stands.
    scope: { id: "learn-preferences" },
    onSuccess: (kept) => {
      // The cache first: every page asks it what to follow (prefs-sync.tsx). An older answer, there or on its way, would undo this.
      void queryClient.cancelQueries({ queryKey: key });
      queryClient.setQueryData<SavedPreferences>(key, kept);
      applyPreferences(site, token, kept.preferences, kept.updatedAt ?? "", setTheme);
    },
    onError: () => {
      setFrom("failed");
      void queryClient.invalidateQueries({ queryKey: key });
    },
  });
  // Saved on another device since, or refused: once nothing is on its way, show what is kept.
  if (from !== at && !save.isPending) {
    setFrom(at);
    setNow(start);
  }
  const change = (part: Partial<LearnerPreferences>) => {
    const next = { ...now, ...part };
    setNow(next);
    save.mutate(next);
  };
  return (
    <>
      <div className="ls-saves">
        <p>{W.synced}</p>
        <p role="status">{!online ? "" : save.isPending ? W.saving : save.isSuccess ? W.saved : ""}</p>
      </div>
      {online ? null : <Offline />}
      {save.isError ? (
        <p className="ln-notice ln-notice-error" role="alert">
          {trouble(save.error)}
        </p>
      ) : null}
      <fieldset className="le-fields" disabled={!online}>
        <Card title={W.look}>
          <div className="ln-card le-sets">
            <div className="le-set">
              <b className="ln-grow">{W.theme}</b>
              <Seg<"dark" | "light">
                label={W.theme}
                value={now.theme ?? "dark"}
                onChange={(id) => change({ theme: id })}
                items={[
                  { id: "dark", label: W.dark, icon: <Moon aria-hidden="true" /> },
                  { id: "light", label: W.light, icon: <Sun aria-hidden="true" /> },
                ]}
              />
            </div>
            <Switch label={W.hideDifficulty} hint={W.hideDifficultyHint} checked={now.hideDifficulty} onChange={(hideDifficulty) => change({ hideDifficulty })} />
            <Switch label={W.hideCompanies} hint={W.hideCompaniesHint} checked={now.hideCompanies} onChange={(hideCompanies) => change({ hideCompanies })} />
          </div>
        </Card>
        <Card title={W.language}>
          <div className="ln-card le-sets">
            {config.reading.hinglish ? (
              <Pick label={W.reading} hint={W.readingHint} value={now.textLang ?? "en"} options={[["en", "English"], ["hi-Latn", "Hinglish"]]} onChange={(v) => change({ textLang: v === "hi-Latn" ? "hi-Latn" : "en" })} />
            ) : null}
            <Pick label={W.code} hint={W.codeHint} value={now.codeLang ?? ""} options={[["", W.codeAny], ["cpp", "C++"], ["java", "Java"]]} onChange={(v) => change({ codeLang: v === "cpp" || v === "java" ? v : null })} />
          </div>
        </Card>
        <Card title={W.editor}>
          <div className="ln-card le-sets">
            <Pick label={W.font} value={String(now.editor.fontSize)} options={FONT_SIZES.map((n) => [String(n), fill(W.px, { n })])} onChange={(v) => change({ editor: { ...now.editor, fontSize: Number(v) } })} />
            <Pick label={W.tab} value={String(now.editor.tabSize ?? "")} options={[["", W.tabAuto], ...TAB_SIZES.map((n) => [String(n), fill(W.spaces, { n })] as const)]} onChange={(v) => change({ editor: { ...now.editor, tabSize: v === "" ? null : Number(v) } })} />
            <Pick label={W.face} value={now.editor.font} options={[["learn", W.faceLearn], ["system", W.faceSystem]]} onChange={(v) => change({ editor: { ...now.editor, font: v === "system" ? "system" : "learn" } })} />
            <Pick label={W.colours} value={now.editor.colours} options={[["page", W.coloursPage], ["dark", W.coloursDark]]} onChange={(v) => change({ editor: { ...now.editor, colours: v === "dark" ? "dark" : "page" } })} />
          </div>
          <EditorSample editor={now.editor} />
        </Card>
      </fieldset>
      <Reminders />
    </>
  );
}

/** What the editor's settings look like, on a few lines of code. */
function EditorSample({ editor }: { readonly editor: LearnerPreferences["editor"] }) {
  const in1 = " ".repeat(editor.tabSize ?? 4);
  return (
    <div className="ls-code" aria-hidden="true" {...(editor.colours === "dark" ? { "data-theme": "dark" } : {})}>
      <p>main.cpp</p>
      <pre style={{ fontSize: editor.fontSize, ...(editor.font === "system" ? { fontFamily: "monospace" } : {}) }}>
        <i>int</i> l = <u>0</u>, r = n - <u>1</u>;{"\n"}
        <i>while</i> (l &lt; r) {"{\n"}
        {in1}
        <i>int</i> sum = a[l] + a[r];{"\n"}
        {in1}
        <i>if</i> (sum == target) <i>break</i>;{"\n"}
        {in1}sum &lt; target ? l++ : r--;{"\n}"}
      </pre>
    </div>
  );
}

function Pick({ label, hint, value, options, onChange }: { readonly label: string; readonly hint?: string; readonly value: string; readonly options: readonly (readonly [string, string])[]; readonly onChange: (next: string) => void }) {
  const id = useId();
  return (
    <div className="le-set">
      <span className="ln-grow">
        <label htmlFor={id}>
          <b>{label}</b>
        </label>
        {hint === undefined ? null : (
          <span className="ln-faint" id={`${id}-h`}>
            {hint}
          </span>
        )}
      </span>
      <select id={id} className="le-select" value={value} aria-describedby={hint === undefined ? undefined : `${id}-h`} onChange={(event) => onChange(event.target.value)}>
        {options.map(([v, words]) => (
          <option key={v} value={v}>
            {words}
          </option>
        ))}
      </select>
    </div>
  );
}

const hourWords = (h: number) => `${h % 12 === 0 ? 12 : h % 12}:00 ${h < 12 ? "am" : "pm"}`;

/** The practice site's own daily reminder (prep-engage.ts), by email or on a device that takes notifications. */
function Reminders() {
  const { client } = useLearnData();
  const online = useOnline();
  const reminder = useLearnQuery(["reminders"], (c) => c.reminders());
  const save = useMutation({ mutationFn: (next: { readonly enabled: boolean; readonly hour: number }) => client.saveReminders(next), onSettled: () => reminder.refetch() });
  const me = useMe();
  const told = useMutation({ mutationFn: (next: Choice) => client.saveNotice(next), onSettled: () => reminder.refetch() });
  if (reminder.data === undefined) return reminder.isError ? <Failed error={reminder.error} onRetry={() => void reminder.refetch()} headingLevel={3} /> : null;
  const r = reminder.data;
  const notices = r.notices ?? [];
  const shown = save.isPending ? save.variables : { enabled: r.enabled, hour: r.hour };
  const way = r.email || (r.push && r.devices > 0);
  return (
    <Card title={W.reminders}>
      <fieldset className="ln-card le-sets le-fields" disabled={!online || save.isPending || told.isPending}>
        <Switch label={W.remind} hint={way ? W.remindHint : W.noWay} checked={shown.enabled} disabled={!way && !shown.enabled} onChange={(enabled) => save.mutate({ enabled, hour: r.hour })} />
        {shown.enabled ? <Pick label={W.hour} value={String(shown.hour)} options={Array.from({ length: 24 }, (_, h) => [String(h), hourWords(h)] as const)} onChange={(v) => save.mutate({ enabled: true, hour: Number(v) })} /> : null}
        <NoticeSwitches choices={notices.map((c) => (told.isPending && told.variables.kind === c.kind ? told.variables : c))} disabled={!way} onChange={(next) => told.mutate(next)} />
        {r.push ? <PushSwitch onChange={() => void reminder.refetch()} /> : null}
      </fieldset>
      {notices.length > 0 && r.email && me.data?.emailVerified === false ? <p className="ln-faint le-note">{W.unconfirmed}</p> : null}
      {save.isError || told.isError ? (
        <p className="ln-notice ln-notice-error" role="alert">
          {trouble(save.error ?? told.error)}
        </p>
      ) : null}
    </Card>
  );
}

/* ---------------- devices and password ---------------- */

function Devices() {
  const sessions = useSessions();
  const me = useOverview();
  const wait = before(sessions);
  if (wait !== null || sessions.data === undefined) return wait;
  return (
    <>
      <SignedInNow data={sessions.data} />
      {sessions.data.history === null ? null : <History history={sessions.data.history} days={sessions.data.historyDays} />}
      {me.data === undefined ? null : <Card title={W.password}>{me.data.hasPassword ? <PasswordForm /> : <p className="ln-card ln-card-pad le-note">{W.google}</p>}</Card>}
    </>
  );
}

function SignedInNow({ data }: { readonly data: Sessions }) {
  const { site, notify } = useLearn();
  const { client } = useLearnData();
  const { leave, dialog } = useSignOut();
  const online = useOnline();
  const queryClient = useQueryClient();
  const again = () => queryClient.invalidateQueries({ queryKey: learnKey(site, "account", "sessions") });
  const end = useMutation({
    mutationFn: async (id: string) => {
      try {
        await new AccountApi(client).endSession(id);
      } catch (error) {
        // Ended already, from there: what was asked for.
        if (!(error instanceof ApiError && error.status === 404)) throw error;
      }
    },
    onSuccess: () => notify({ tone: "ok", text: W.endedOne }),
    onSettled: again,
  });
  const others = useMutation({ mutationFn: () => new AccountApi(client).endOthers(), onSuccess: ({ ended }) => notify({ tone: "ok", text: ended === 1 ? W.endedOne : fill(W.endedN, { n: ended }) }), onSettled: again });
  const busy = !online || end.isPending || others.isPending;
  const failed = end.error ?? others.error;
  const alone = data.sessions.length <= 1;
  return (
    <Card title={W.sessions}>
      {dialog}
      <ul className="ln-card le-list">
        {data.sessions.map((s) => (
          <li key={s.id} className="le-row">
            <Monitor className="le-row-ic" aria-hidden="true" />
            <div className="ln-grow">
              <b>{s.device ?? (s.current ? W.thisDevice : W.aDevice)}</b> {s.current && s.device !== null ? <span className="le-tag le-tag-ok">{W.thisDevice}</span> : null}
              <p className="ln-faint">
                {W.since} <Dated at={s.startedAt} time />
              </p>
            </div>
            <button
              type="button"
              className="ln-btn ln-btn-sm"
              disabled={busy}
              aria-label={s.current ? undefined : fill(W.endOf, { device: s.device ?? W.aDevice, when: new Date(s.startedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }) })}
              onClick={() => (s.current ? leave() : end.mutate(s.id))}
            >
              {W.end}
            </button>
          </li>
        ))}
      </ul>
      {failed === null ? null : (
        <p className="ln-notice ln-notice-error" role="alert">
          {trouble(failed)}
        </p>
      )}
      {alone ? (
        <p className="le-note">{W.onlyHere}</p>
      ) : (
        <button type="button" className="ln-btn le-start" disabled={busy} onClick={() => others.mutate()}>
          {W.endOthers}
        </button>
      )}
    </Card>
  );
}

function History({ history, days }: { readonly history: NonNullable<Sessions["history"]>; readonly days: number }) {
  return (
    <Card title={W.history}>
      <p className="ln-notice ln-notice-info">
        <Info aria-hidden="true" />
        <span>{fill(W.historyNote, { n: days })}</span>
      </p>
      {history.length === 0 ? (
        <p className="ln-card ln-card-pad le-note">{W.historyNone}</p>
      ) : (
        <div className="ln-card le-scroll" tabIndex={0} role="region" aria-label={W.history}>
          <table className="le-table">
            <thead>
              <tr>
                {[W.device, W.time, W.method, W.network, W.now].map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.id}>
                  <th scope="row">
                    {h.device} {h.current ? <span className="le-tag le-tag-ok">{W.thisDevice}</span> : null}
                  </th>
                  <td>
                    <Dated at={h.at} time />
                  </td>
                  <td>{METHOD[h.method]}</td>
                  <td>{h.sameNetwork === null ? "–" : h.sameNetwork ? W.same : W.other}</td>
                  <td>{END[h.end]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

function PasswordForm() {
  const { site } = useLearn();
  const { client } = useLearnData();
  const online = useOnline();
  const queryClient = useQueryClient();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const change = useMutation({
    mutationFn: () => new AccountApi(client).changePassword(current, next),
    onSuccess: () => {
      setCurrent("");
      setNext("");
      return queryClient.invalidateQueries({ queryKey: learnKey(site, "account", "sessions") });
    },
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!change.isPending) change.mutate();
  };
  return (
    <form className="ln-card ln-card-pad le-form" onSubmit={submit}>
      <PasswordField label={W.current} value={current} onChange={setCurrent} />
      <PasswordField label={W.next} value={next} onChange={setNext} fresh />
      {change.isError ? (
        <p className="ln-notice ln-notice-error" role="alert">
          {trouble(change.error)}
        </p>
      ) : null}
      {change.isSuccess ? (
        <p className="ln-notice ln-notice-ok" role="status">
          {W.changed}
        </p>
      ) : null}
      <button type="submit" className="ln-btn ln-btn-pri le-start" disabled={!online || change.isPending || current === "" || next === ""}>
        {W.change}
      </button>
    </form>
  );
}

/* ---------------- privacy and data ---------------- */

/** The tile of each row of `whoRows`, in its order. */
const WHO: readonly (readonly [ReactNode, Tone])[] = [
  [<Lock key="n" aria-hidden="true" />, "green"],
  [<Mail key="e" aria-hidden="true" />, "blue"],
  [<Trophy key="c" aria-hidden="true" />, "gold"],
  [<User key="u" aria-hidden="true" />, "orange"],
  [<CodeXml key="s" aria-hidden="true" />, "sky"],
  [<Flag key="r" aria-hidden="true" />, "red"],
];

function Privacy() {
  const { site, notify } = useLearn();
  const { client } = useLearnData();
  const config = useSettings();
  const online = useOnline();
  const me = useOverview();
  const [deleting, setDeleting] = useState(false);
  const get = useMutation({
    mutationFn: () => new AccountApi(client).export(),
    onSuccess: (data) => {
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = `my-data-${site}.json`;
      link.click();
      URL.revokeObjectURL(url);
      notify({ tone: "ok", text: W.downloaded });
    },
  });
  return (
    <>
      <Card title={W.who}>
        <dl className="ln-card le-sees">
          {W.whoRows.map(([what, who], i) => (
            <div key={what} className={`ln-tone ln-t-${WHO[i]![1]}`}>
              {WHO[i]![0]}
              <dt>{what}</dt>
              <dd>{who}</dd>
            </div>
          ))}
          {config.features.publicProfile && screenOn(config, "profile") ? (
            <div className="ln-tone ln-t-violet">
              <User aria-hidden="true" />
              <dt>{W.whoProfile}</dt>
              <dd>
                {W.whoProfileOn}.{" "}
                <ScreenLink to="profile">
                  {W.openProfile}
                  <Chevron className="le-inline-ic" aria-hidden="true" />
                </ScreenLink>
              </dd>
            </div>
          ) : null}
        </dl>
      </Card>
      <Card title={W.download}>
        <div className="ls-pic">
          <img src={art("book")} alt="" width="96" height="96" loading="lazy" />
          <p className="ln-grow">{W.downloadBody}</p>
          <button type="button" className="ln-btn ln-btn-pri" disabled={!online || get.isPending} onClick={() => get.mutate()}>
            <Download aria-hidden="true" />
            {get.isPending ? W.downloading : W.download}
          </button>
        </div>
        {get.isError ? (
          <p className="ln-notice ln-notice-error" role="alert">
            {get.error instanceof ApiError && get.error.status === 429 ? W.downloadMany : W.failed}
          </p>
        ) : null}
      </Card>
      <Card title={W.delTitle} tone="red">
        <div className="ln-card le-row">
          <p className="ln-grow">{W.delBody}</p>
          <button type="button" className="ln-btn le-btn-red" aria-haspopup="dialog" disabled={me.data === undefined} onClick={() => setDeleting(true)}>
            {W.del}
          </button>
        </div>
      </Card>
      {deleting && me.data !== undefined ? <DeleteAccount email={me.data.email} onClose={() => setDeleting(false)} /> : null}
    </>
  );
}

/* ---------------- AI credits ---------------- */

function AiCredits() {
  const credits = useCredits();
  const wait = before(credits);
  if (wait !== null || credits.data === undefined) return wait;
  return (
    <>
      <Card title={W.balance}>
        <div className="ls-pic">
          <img src={art("chat")} alt="" width="96" height="96" />
          <p className="ls-big">
            <b>{credits.data.balance.toLocaleString("en-IN")}</b> {W.creditsWord}
          </p>
        </div>
      </Card>
      <Card title={W.creditHistory}>
        {credits.data.history.length === 0 ? (
          <p className="ln-card ln-card-pad le-note">{W.creditsNone}</p>
        ) : (
          <div className="ln-card le-scroll" tabIndex={0} role="region" aria-label={W.creditHistory}>
            <table className="le-table">
              <thead>
                <tr>
                  {[W.date, W.feature, W.credits].map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {credits.data.history.map((h, i) => (
                  <tr key={`${h.at}-${i}`}>
                    <td>
                      <Dated at={h.at} time />
                    </td>
                    <td>{REASON[h.reason]}</td>
                    <td className="le-num">{h.delta > 0 ? `+${h.delta.toLocaleString("en-IN")}` : h.delta.toLocaleString("en-IN")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
