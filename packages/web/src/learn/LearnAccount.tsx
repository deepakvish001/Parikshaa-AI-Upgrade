import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { Check } from "lucide-react";
import { useMedia } from "@parikshaa/brand/kit";
import { ApiError } from "../api.ts";
import { leaveForGoogle } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { isNotFound, keepNext, safeNext, useLearnData, usePotd, useSettings, useSignInOptions } from "./data.tsx";
import { Dots, DotsPanel, type DotShape } from "./dots.tsx";
import { ArrowRight } from "./icons.tsx";
import { LegalLinks } from "./legal-links.tsx";
import { PasswordField } from "./password-field.tsx";
import { FORGOT, resetOffer } from "./reset-link.ts";
import { screenOn } from "./screen-on.ts";
import type { Tri } from "./screens.ts";
import { fill } from "./text.ts";
import "./learn-account.css";

/**
 * Learn's own sign-in and sign-up (tracker row 140, K2-2), drawn as the
 * approved mock's `login` and `signup` (docs/learn/mock-v7), on the practice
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
  inTitle: ["Welcome back."],
  inSub: ["Your plan and your streak are where you left them."],
  upTitle: ["Start with line one."],
  // The launch is free (owner, 3 Dec 2026; tracker row 142t); the tutor comes with the paid plan.
  upSub: ["Free. It takes under a minute."],
  google: ["Continue with Google"],
  or: ["or with email"],
  name: ["Your name"],
  email: ["Email"],
  password: ["Password"],
  emailLike: ["you@college.edu"],
  signIn: ["Sign in"],
  signUp: ["Make my account"],
  forgot: ["Forgot password?"],
  forgotHelp: ["Forgot your password? Write to"],
  wrong: ["That email and password do not match an account here."],
  taken: ["There is already an account with this email."],
  tooMany: ["Too many tries. Wait a few minutes, then try again."],
  invalid: ["Check your name, email and password (12 characters or more)."],
  siteMissing: ["This practice site is closed or does not exist, so there is no signing in or up here. Check the address with your college or company."],
  failed: ["That did not go through. Nothing is lost; try again."],
  adult: ["I am 18 or older"],
  adultNeeded: ["Tick “I am 18 or older” to make an account here."],
  adultWhy: ["This site is for adults. We keep only that you said so, not your age."],
  checkEmail: ["Account made. We sent a link to {email}: open it to confirm your address."],
  // After signing up where the site asks for a confirmed address before submitting (docs/learn/mock-v8, `verify`).
  mailTitle: ["Check your email."],
  mailSub: ["We sent a link to {email}. Open it to confirm your address: submitting code opens once you do."],
  mailHint: ["No mail after a minute? Look in spam, then ask for a new link."],
  mailAgain: ["Send the link again"],
  mailSent: ["Sent again"],
  mailOn: ["Look around first"],
  mailSay: ["Almost in."],
  // The panel beside the form.
  potd: ["Problem of the day"],
  gets: ["Run and submit code"],
  getsPlan: ["Keep your plan and streak"],
  getsBattle: ["Battle a friend"],
  inSay: ["One more today."],
  upSay: ["Day one. Line one."],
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

/** Shapes the dots take beside the form, and on a phone above it (dots.tsx). */
export interface AuthDots {
  readonly beside: readonly DotShape[];
  readonly above: readonly DotShape[];
}

/**
 * A page outside the app's frame (docs/learn/mock-v7, more.js `Auth`): the form, the site's own pages under it, and beside
 * them a few large words over the dots; on a phone the dots stand above the form, without the words. The bar above
 * (LearnApp's) lies over the form's side (learn-account.css).
 */
export function AuthPage({ dots, say, foot, children }: { readonly dots: AuthDots; readonly say: string; /** At the panel's foot, in place of what the dots show. */ readonly foot?: ReactNode; readonly children: ReactNode }) {
  const { t } = useLearn();
  const settings = useSettings();
  const wide = useMedia("(min-width: 1001px)");
  return (
    <div className="la-auth">
      <div className="la-form">
        <div className="la-in">
          {wide ? null : <Dots className="la-above" shapes={dots.above} place="middle" />}
          {children}
        </div>
        <div className="la-foot">
          <span>{`© ${new Date().getFullYear()} Parikshaa`}</span>
          <LegalLinks className="la-legal" />
          {screenOn(settings, "help") ? <ScreenLink to="help">{t(W.help)}</ScreenLink> : null}
        </div>
      </div>
      {wide ? (
        <DotsPanel shapes={dots.beside} foot={foot}>
          <p className="la-say">
            {say.split(/(?<=[.!?])\s+/).map((line) => (
              <span key={line}>{line} </span>
            ))}
          </p>
        </DotsPanel>
      ) : null}
    </div>
  );
}

/** Today's problem, beside the form for signing in. It asks for it only where it is drawn: the panel is not there on a phone. */
function TodaysProblem() {
  const { t } = useLearn();
  const settings = useSettings();
  const today = usePotd(null).data?.today;
  // Nothing in its place while it is read or where there is none: it is an extra.
  if (today === undefined || today === null) return <span />;
  return (
    <div className="la-today">
      <p>{t(W.potd)}</p>
      <b>{today.title}</b>
      <span>{settings.levelNames[today.difficulty]}</span>
    </div>
  );
}

/** What an account opens, beside the form for making one. */
function WhatOpens() {
  const { t } = useLearn();
  const settings = useSettings();
  return (
    <ul className="la-gets">
      {[W.gets, W.getsPlan, ...(screenOn(settings, "battles") ? [W.getsBattle] : [])].map((line) => (
        <li key={line[0]}>
          <Check aria-hidden="true" />
          {t(line)}
        </li>
      ))}
    </ul>
  );
}

/** The account is made and its address is not confirmed yet: where to look, a new link, and the way on without it. */
function CheckEmail({ email, on }: { readonly email: string; readonly on: () => void }) {
  const { t } = useLearn();
  const { client } = useLearnData();
  const title = useRef<HTMLHeadingElement>(null);
  // It takes the form's place: a screen reader hears what happened.
  useEffect(() => title.current?.focus(), []);
  const again = useMutation({ mutationFn: () => client.resendVerification() });
  return (
    <AuthPage dots={{ beside: ["tick", "code"], above: ["tick"] }} say={t(W.mailSay)}>
      <h1 className="la-h" ref={title} tabIndex={-1}>
        {t(W.mailTitle)}
      </h1>
      <p className="la-sub la-wrap">{fill(t(W.mailSub), { email })}</p>
      <p className="la-sub">{t(W.mailHint)}</p>
      {again.isError ? (
        <p className="la-error" role="alert">
          {t(refusal(again.error))}
        </p>
      ) : null}
      <button type="button" className="ln-btn ln-btn-lg" disabled={again.isPending || again.isSuccess} onClick={() => again.mutate()}>
        <span aria-live="polite">{t(again.isSuccess ? W.mailSent : W.mailAgain)}</span>
      </button>
      <button type="button" className="ln-btn ln-btn-pri ln-btn-lg la-on" onClick={on}>
        {t(W.mailOn)}
        <ArrowRight aria-hidden="true" />
      </button>
    </AuthPage>
  );
}

/** Why a sign-in or sign-up was refused, in the learner's words. */
export function refusal(error: unknown): Tri {
  if (!(error instanceof ApiError)) return W.failed;
  // Signing in and up are the site's own addresses: not found means the site is closed or missing.
  if (isNotFound(error)) return W.siteMissing;
  if (error.code === "sign_in_failed") return W.wrong;
  if (error.code === "email_taken") return W.taken;
  if (error.code === "adult_needed") return W.adultNeeded;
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
  const settings = useSettings();
  const next = nextOf();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adult, setAdult] = useState(false);
  const askAdult = mode === "signup" && options.data?.adultsOnly === true;
  // Already signed in when the page opened: nothing to do here.
  const [already] = useState(signedIn);
  useEffect(() => {
    if (already) go(next ?? "aaj", true);
    // Once, on opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /** The new account's address, once made, while the site waits for it to be confirmed. */
  const [unconfirmed, setUnconfirmed] = useState<string | null>(null);
  // From the plan page, with a goal already written: back to it, not to the questions that would ask the same.
  const begin = () => go(next === "plan/ask" ? next : "onboarding");
  const send = useMutation({
    mutationFn: () => (mode === "signup" ? client.signUp(name.trim(), email.trim(), password, askAdult && adult) : client.signIn(email.trim(), password)),
    onSuccess: (session) => {
      signIn(session.token);
      if (mode === "signup") {
        if (options.data?.requireVerified === true && !session.learner.emailVerified) return setUnconfirmed(session.learner.email);
        begin();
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
  // Only while this server sends mail; else the site's help address, when it has one.
  const forgot = mode === "signin" ? resetOffer(options.data) : null;
  if (already) return null;
  if (unconfirmed !== null) return <CheckEmail email={unconfirmed} on={begin} />;
  const leave = () => {
    leaveForGoogle(site);
    keepNext(site, next);
  };
  return (
    <AuthPage dots={mode === "signup" ? { beside: ["code", "tree", "cup", "tick"], above: ["code", "tick"] } : { beside: ["tick", "cup", "code", "tree"], above: ["tick", "cup"] }} say={t(mode === "signup" ? W.upSay : W.inSay)} foot={mode === "signup" ? <WhatOpens /> : screenOn(settings, "potd") ? <TodaysProblem /> : undefined}>
      <h1 className="la-h">{t(mode === "signup" ? W.upTitle : W.inTitle)}</h1>
      <p className="la-sub">{t(mode === "signup" ? W.upSub : W.inSub)}</p>
      {options.data?.google === true ? (
        <>
          <a className="ln-btn ln-btn-lg la-google" href={client.googleUrl} onClick={leave} onAuxClick={leave}>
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
        {askAdult ? (
          <label className="la-adult">
            <input type="checkbox" required checked={adult} onChange={(e) => setAdult(e.target.checked)} />
            <span>
              {t(W.adult)}
              <small>{t(W.adultWhy)}</small>
            </span>
          </label>
        ) : null}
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
        {send.isError && !(isNotFound(send.error) && isNotFound(options.error)) ? (
          <p className="la-error" role="alert">
            {t(refusal(send.error))}
            {refusal(send.error) === W.taken ? (
              <>
                {" "}
                <ScreenLink to={next === null ? "signin" : `signin?next=${encodeURIComponent(next)}`}>{t(W.signIn)}</ScreenLink>
              </>
            ) : null}
          </p>
        ) : null}
        <button type="submit" className="ln-btn ln-btn-pri ln-btn-lg" disabled={send.isPending}>
          {t(mode === "signup" ? W.signUp : W.signIn)}
          <ArrowRight aria-hidden="true" />
        </button>
      </form>
    </AuthPage>
  );
}
