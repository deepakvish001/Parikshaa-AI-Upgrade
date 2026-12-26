import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { MarkP } from "@parikshaa/brand/react";
import { ApiError } from "../api.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { isNotFound, keepNext, safeNext, useLearnData, useSettings, useSignInOptions } from "./data.tsx";
import { ArrowRight, icon, type LearnIcon } from "./icons.tsx";
import { LegalLinks } from "./legal-links.tsx";
import { art } from "./page-head.tsx";
import { FORGOT, resetOffer } from "./reset-link.ts";
import { screenOn } from "./screen-on.ts";
import type { Tri } from "./screens.ts";
import { fill } from "./text.ts";
import "./learn-account.css";

/**
 * Learn's own sign-in and sign-up (tracker row 140, K2-2), drawn as the
 * approved mock's `login` and `signup` (docs/learn/mock-v6/account.js), on the practice
 * site's own routes and session: email and password
 * (`POST /practice/<site>/signin`, `/signup`), and Google where the site
 * offers it (`/auth/google`, which comes back with `#session=`; data.tsx keeps
 * it). Nothing new on the server, and the account is the practice site's.
 *
 * After signing in the learner goes back to where they set out from (`?next=`,
 * only a screen of this site: `safeNext`), else to Aaj; after signing up, to
 * onboarding. The mock's phone OTP and campus sign-in have no backend yet
 * (Kadam 3/4), so they are not offered.
 */

export const W = {
  inTitle: ["Your plan is waiting."],
  inSub: ["Sign in to pick up where you left off."],
  upTitle: ["Make your account."],
  // The launch is free (owner, 3 Dec 2026; tracker row 142t); the tutor comes with the paid plan.
  upSub: ["Under a minute, then six questions and your plan. Every lesson, problem and editorial is free."],
  google: ["Continue with Google"],
  or: ["or with your email"],
  name: ["Your name"],
  email: ["Email"],
  password: ["Password"],
  emailLike: ["you@college.edu"],
  // Not "the password": a label with that word would answer for the field too.
  peek: ["Show what you type"],
  passwordHint: ["12 characters or more. A short sentence is easy to remember."],
  passwordShort: ["{n} more characters"],
  passwordOneShort: ["1 more character"],
  passwordGood: ["Good. A few more words make it stronger."],
  passwordStrong: ["Strong"],
  signIn: ["Sign in"],
  signUp: ["Make my account"],
  forgot: ["Forgot password?"],
  forgotHelp: ["Forgot your password? Write to"],
  newHere: ["New here?"],
  makeOne: ["Make an account"],
  haveOne: ["Have an account?"],
  wrong: ["That email and password do not match an account here."],
  taken: ["There is already an account with this email. Sign in instead."],
  tooMany: ["Too many tries. Wait a few minutes, then try again."],
  invalid: ["Check your name, email and password (12 characters or more)."],
  siteMissing: ["This practice site is closed or does not exist, so there is no signing in or up here. Check the address with your college or company."],
  failed: ["That did not go through. Nothing is lost; try again."],
  checkEmail: ["Account made. We sent a link to {email}: open it to confirm your address."],
  // The panel beside the form.
  tag: ["Get Accepted."],
  tagSub: ["Code that passes every test."],
  cardSub: ["Your admit card fills in as you type."],
  card: ["Admit card"],
  candidate: ["Candidate"],
  noName: ["Your name"],
  noEmail: ["Your email"],
  help: ["Help"],
} as const satisfies Record<string, Tri>;

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.6l6.2 5.2C37 38.2 44 33 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

const Eye = icon(
  "eye",
  <>
    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
    <circle cx="12" cy="12" r="3" />
    <path className="la-eye-off" d="m3 3 18 18" />
  </>,
);
const Person: LearnIcon = icon(
  "user-round",
  <>
    <circle cx="12" cy="8" r="5" />
    <path d="M20 21a8 8 0 0 0-16 0" />
  </>,
);

/** How far a new password has come: bars filled (0 to 4) and what to say. Length first, as the server asks for 12. */
export function strength(password: string): readonly [bars: 0 | 1 | 2 | 3 | 4, says: Tri, missing: number] {
  const n = password.length;
  if (n === 0) return [0, W.passwordHint, 0];
  if (n < 12) return [n > 7 ? 2 : 1, n === 11 ? W.passwordOneShort : W.passwordShort, 12 - n];
  const kinds = [/\s/, /\d/, /[^\w\s]/].filter((kind) => kind.test(password)).length;
  return n > 17 || kinds > 1 ? [4, W.passwordStrong, 0] : [3, W.passwordGood, 0];
}

/** A password's field with its eye; a new one (`fresh`) also shows how strong it is, which the field is described by. */
export function PasswordField({ label, value, onChange, fresh = false }: { readonly label: Tri; readonly value: string; readonly onChange: (value: string) => void; readonly fresh?: boolean }) {
  const { t } = useLearn();
  const id = useId();
  const [shown, setShown] = useState(false);
  const [bars, says, missing] = strength(value);
  return (
    <div className="ln-field">
      <label htmlFor={id}>{t(label)}</label>
      <span className="la-pass">
        <input
          id={id}
          className="ln-input"
          type={shown ? "text" : "password"}
          autoComplete={fresh ? "new-password" : "current-password"}
          autoCapitalize="none"
          spellCheck={false}
          required
          minLength={fresh ? 12 : 1}
          maxLength={200}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          {...(fresh ? { "aria-describedby": `${id}-hint` } : {})}
        />
        <button type="button" className="ln-icon-btn la-peek" aria-pressed={shown} aria-label={t(W.peek)} title={t(W.peek)} onClick={() => setShown(!shown)}>
          <Eye aria-hidden="true" />
        </button>
      </span>
      {fresh ? (
        <span className="la-strong">
          <span className={`la-bars la-s${bars}`} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span id={`${id}-hint`}>{fill(t(says), { n: missing })}</span>
        </span>
      ) : null}
    </div>
  );
}

const firsts = (name: string): string => name.trim().split(/\s+/).slice(0, 2).map((word) => [...word][0] ?? "").join("").toUpperCase();
/** The bars at the card's foot are a pattern, not a code: nothing reads them. */
const BARS = Array.from({ length: 38 }, (_, i) => `la-b${1 + ((i * 7 + (i % 5) * 3) % 3)}`);

/** The learner's admit card, filled as they type: a picture of the form beside it, so it is not read out twice. */
function AdmitCard({ name, email }: { readonly name: string; readonly email: string }) {
  const { t } = useLearn();
  const initials = firsts(name);
  return (
    <div className="la-admit" aria-hidden="true">
      <div className="la-admit-top">
        <MarkP />
        <span>
          <b>Parikshaa</b>
          {t(W.card)}
        </span>
        <b className="la-year">{new Date().getFullYear()}</b>
      </div>
      <div className="la-admit-body">
        <span className="la-face">{initials === "" ? <Person /> : initials}</span>
        <dl>
          <dt>{t(W.candidate)}</dt>
          <dd className={name.trim() === "" ? "la-blank" : undefined}>{name.trim() || t(W.noName)}</dd>
          <dt>{t(W.email)}</dt>
          <dd className={email.trim() === "" ? "la-blank" : undefined}>{email.trim() || t(W.noEmail)}</dd>
        </dl>
      </div>
      <div className="la-admit-foot">
        <span className="la-code">
          {BARS.map((width, i) => (
            <i key={i} className={width} />
          ))}
        </span>
        <b>{t(W.tag)}</b>
      </div>
    </div>
  );
}

/**
 * A page outside the app's frame: the blue panel with a drawing and a line (on a phone, the drawing alone, on top), the
 * form beside it, and the site's own pages under it. The bar above (LearnApp's) lies over the panel (learn-account.css).
 */
export function AuthPage({ picture, tag, line, card, children }: { readonly picture?: string; readonly tag: string; readonly line: string; readonly card?: ReactNode; readonly children: ReactNode }) {
  const { t } = useLearn();
  const settings = useSettings();
  return (
    <div className={`la-auth${card === undefined ? "" : " la-up"}`}>
      <div className="la-side">
        {card ?? (picture === undefined ? null : <img className={picture.startsWith("scene-") ? "la-pic la-scene" : "la-pic"} src={art(picture)} alt="" width="540" height="540" />)}
        <div className="la-words">
          <p className="la-tag">{tag}</p>
          <p>{line}</p>
        </div>
      </div>
      <div className="la-form">
        <div className="la-in">{children}</div>
        <div className="la-foot">
          <LegalLinks className="la-legal" />
          {screenOn(settings, "help") ? <ScreenLink to="help">{t(W.help)}</ScreenLink> : null}
        </div>
      </div>
    </div>
  );
}

/** Why a sign-in or sign-up was refused, in the learner's words. */
export function refusal(error: unknown): Tri {
  if (!(error instanceof ApiError)) return W.failed;
  // Signing in and up are the site's own addresses: not found means the site is closed or missing.
  if (isNotFound(error)) return W.siteMissing;
  if (error.code === "sign_in_failed") return W.wrong;
  if (error.code === "email_taken") return W.taken;
  if (error.code === "too_many_attempts" || error.status === 429) return W.tooMany;
  if (error.code === "invalid" || error.status === 400 || error.status === 422) return W.invalid;
  return W.failed;
}

/** `?next=` on this page's address, if it names a screen of this site. */
const nextOf = (): string | null => safeNext(new URLSearchParams(window.location.search).get("next"));

export function AccountPage({ mode }: { readonly mode: "signin" | "signup" }) {
  const { t, go, site, notify } = useLearn();
  const { client, signedIn, signIn } = useLearnData();
  const options = useSignInOptions();
  const next = nextOf();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Already signed in when the page opened: nothing to do here.
  const [already] = useState(signedIn);
  useEffect(() => {
    if (already) go(next ?? "aaj", true);
    // Once, on opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const send = useMutation({
    mutationFn: () => (mode === "signup" ? client.signUp(name.trim(), email.trim(), password) : client.signIn(email.trim(), password)),
    onSuccess: (session) => {
      signIn(session.token);
      if (mode === "signup") {
        // From the plan page, with a goal already written: back to it, not to the questions that would ask the same.
        go(next === "plan/ask" ? next : "onboarding");
        notify({ tone: "info", text: fill(t(W.checkEmail), { email: session.learner.email }) });
      } else {
        go(next ?? "aaj");
      }
    },
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    send.mutate();
  };
  const other = mode === "signup" ? "signin" : "signup";
  // Only while this server sends mail; else the site's help address, when it has one.
  const forgot = mode === "signin" ? resetOffer(options.data) : null;
  if (already) return null;
  return (
    <AuthPage
      picture="scene-first"
      tag={t(W.tag)}
      line={t(mode === "signup" ? W.cardSub : W.tagSub)}
      {...(mode === "signup" ? { card: <AdmitCard name={name} email={email} /> } : {})}
    >
      <h1 className="la-h">{t(mode === "signup" ? W.upTitle : W.inTitle)}</h1>
      <p className="la-sub">{t(mode === "signup" ? W.upSub : W.inSub)}</p>
      {options.data?.google === true ? (
        <>
          <a className="ln-btn ln-btn-lg la-google" href={client.googleUrl} onClick={() => keepNext(site, next)}>
            <GoogleG />
            {t(W.google)}
          </a>
          <p className="la-or">
            <span>{t(W.or)}</span>
          </p>
        </>
      ) : null}
      {isNotFound(options.error) ? (
        <p className="la-error" role="alert">
          {t(W.siteMissing)}
        </p>
      ) : null}
      <form className="la-fields" onSubmit={submit} aria-label={t(mode === "signup" ? W.signUp : W.signIn)}>
        {mode === "signup" ? (
          <label className="ln-field">
            <span>{t(W.name)}</span>
            <input className="ln-input" autoComplete="name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
          </label>
        ) : null}
        <label className="ln-field">
          <span>{t(W.email)}</span>
          <input className="ln-input" type="email" autoComplete="email" placeholder={t(W.emailLike)} required maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <PasswordField label={W.password} value={password} onChange={setPassword} fresh={mode === "signup"} />
        {send.isError && !(isNotFound(send.error) && isNotFound(options.error)) ? (
          <p className="la-error" role="alert">
            {t(refusal(send.error))}
          </p>
        ) : null}
        <button type="submit" className="ln-btn ln-btn-pri ln-btn-lg" disabled={send.isPending}>
          {t(mode === "signup" ? W.signUp : W.signIn)}
          <ArrowRight aria-hidden="true" />
        </button>
      </form>
      <div className="la-links">
        {forgot === null ? null : (
          <p className="la-switch">
            {forgot === "page" ? (
              <ScreenLink to={FORGOT}>{t(W.forgot)}</ScreenLink>
            ) : (
              <>
                {t(W.forgotHelp)}{" "}
                <a className="la-mail" href={`mailto:${forgot.email}`}>
                  {forgot.email}
                </a>
              </>
            )}
          </p>
        )}
        <p className="la-switch">
          {t(mode === "signup" ? W.haveOne : W.newHere)}{" "}
          <ScreenLink to={next === null ? other : `${other}?next=${encodeURIComponent(next)}`}>{t(mode === "signup" ? W.signIn : W.makeOne)}</ScreenLink>
        </p>
      </div>
    </AuthPage>
  );
}
