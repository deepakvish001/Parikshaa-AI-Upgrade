import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { MailCheck } from "lucide-react";
import { ApiError } from "../api.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { isNotFound, Loading, useLearnData, useSignInOptions } from "./data.tsx";
import { ArrowRight } from "./icons.tsx";
import { W as A } from "./LearnAccount.tsx";
import { dropResetToken, FORGOT, resetOffer, resetToken, takeResetToken } from "./reset-link.ts";
import type { Tri } from "./screens.ts";
import { fill } from "./text.ts";
import "./learn-account.css";

/**
 * A forgotten password (audit row 146(1)): asking for a link (`forgot-password`) and setting a new password with it
 * (`reset-password`, opened from the mail). The server answers the same for every address, so the first page never says
 * whether one has an account. The link's token is taken out of the address before this page draws (reset-link.ts).
 */

export const R = {
  /** The browser tab's names. */
  askTab: ["Forgot password"],
  newTab: ["New password"],
  askTitle: ["Forgot your password?"],
  askSub: ["Give the email you signed up with. We send a link there to set a new password."],
  ask: ["Send the link"],
  sentTitle: ["Check your email."],
  sent: ["If an account here uses {email}, a link to set a new password is on its way. It works once, for an hour."],
  sentHint: ["Nothing after a few minutes? Look in spam, and check the spelling above. If you asked more than once, only the newest link works."],
  other: ["Use another email"],
  back: ["Back to sign in"],
  offTitle: ["No reset by email yet."],
  off: ["This site cannot send email yet, so a password cannot be reset here."],
  offHelp: ["Write to {email} for help."],
  offAsk: ["Ask your college or company for help."],
  badEmail: ["Check the email address."],
  askMany: ["Too many links asked for. If one came, use the newest; otherwise wait a while and ask again."],
  newTitle: ["Set a new password."],
  newSub: ["Saving it signs you in here, and out on every other device."],
  password: ["New password"],
  show: ["Show the password"],
  save: ["Save the new password"],
  dead: ["This link was used already, or has run out."],
  noLinkTitle: ["Open the link in your email."],
  noLink: ["This page works from the link we sent. Open it from the email again, or ask for a new one."],
  again: ["Ask for a new link"],
  weak: ["A password has 12 characters or more."],
  doneTitle: ["Your password is changed."],
  done: ["You are signed in here, and signed out on every other device."],
  go: ["Continue"],
} as const satisfies Record<string, Tri>;

const failed = (error: unknown): Tri => {
  if (isNotFound(error)) return A.siteMissing;
  if (!(error instanceof ApiError)) return A.failed;
  if (error.code === "mail_off") return R.off;
  if (error.status === 429) return R.askMany;
  if (error.status === 400 || error.status === 422) return R.badEmail;
  return A.failed;
};

/** The link opens nothing: used, replaced or run out (410), or cut short on its way here (400: no link's token at all). */
const isDead = (error: unknown): boolean => error instanceof ApiError && (error.status === 410 || error.status === 400);

/** The heading, given the focus when it takes a form's place, so a screen reader hears what happened. */
function Heading({ text, moved = false }: { readonly text: string; readonly moved?: boolean }) {
  const at = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (moved) at.current?.focus();
  }, [moved]);
  return (
    <h1 className="la-h" ref={at} tabIndex={moved ? -1 : undefined}>
      {text}
    </h1>
  );
}

const Page = ({ children }: { readonly children: ReactNode }) => (
  <div className="la-auth la-one">
    <div className="la-form">
      <div className="la-in">{children}</div>
    </div>
  </div>
);

export function ForgotPage() {
  const { t, setTitle } = useLearn();
  const { client } = useLearnData();
  const options = useSignInOptions();
  const [email, setEmail] = useState("");
  const [again, setAgain] = useState(false);
  useEffect(() => setTitle?.(t(R.askTab)), [setTitle, t]);
  const send = useMutation({ mutationFn: (to: string) => client.request("/password-reset", { method: "POST", body: JSON.stringify({ email: to }) }) });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!send.isPending) send.mutate(email.trim());
  };
  const back = (
    <p className="la-switch">
      <ScreenLink to="signin">{t(R.back)}</ScreenLink>
    </p>
  );
  if (options.isPending) return <Loading />;
  if (isNotFound(options.error)) {
    return (
      <Page>
        <Heading text={t(R.askTitle)} />
        <p className="la-error" role="alert">
          {t(A.siteMissing)}
        </p>
      </Page>
    );
  }
  // An answer that did not come (offline) leaves the form: sending says what went wrong.
  const offer = options.data === undefined ? "page" : resetOffer(options.data);
  if (offer !== "page") {
    return (
      <Page>
        <Heading text={t(R.offTitle)} />
        <p className="la-sub">
          {t(R.off)} {offer === null ? t(R.offAsk) : <Help email={offer.email} words={t(R.offHelp)} />}
        </p>
        {back}
      </Page>
    );
  }
  if (send.isSuccess) {
    return (
      <Page>
        <MailCheck className="la-mark" aria-hidden="true" />
        <Heading text={t(R.sentTitle)} moved />
        <p className="la-sub la-wrap">{fill(t(R.sent), { email: send.variables })}</p>
        <p className="ln-faint">{t(R.sentHint)}</p>
        <button
          type="button"
          className="ln-btn"
          onClick={() => {
            setAgain(true);
            send.reset();
          }}
        >
          {t(R.other)}
        </button>
        {back}
      </Page>
    );
  }
  return (
    <Page>
      <Heading text={t(R.askTitle)} moved={again} />
      <p className="la-sub">{t(R.askSub)}</p>
      <form className="la-fields" onSubmit={submit} aria-label={t(R.askTitle)}>
        <label className="ln-field">
          <span>{t(A.email)}</span>
          <input className="ln-input" type="email" autoComplete="email" required maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        {send.isError ? (
          <p className="la-error" role="alert">
            {t(failed(send.error))}
          </p>
        ) : null}
        <button type="submit" className="ln-btn ln-btn-pri ln-btn-lg" disabled={send.isPending}>
          {t(R.ask)}
          <ArrowRight aria-hidden="true" />
        </button>
      </form>
      {back}
    </Page>
  );
}

/** Words with an address to write to in them. */
export function Help({ email, words }: { readonly email: string; readonly words: string }) {
  const [before, after = ""] = words.split("{email}");
  return (
    <>
      {before}
      <a className="la-mail" href={`mailto:${email}`}>
        {email}
      </a>
      {after}
    </>
  );
}

export function ResetPage() {
  const { t, site, setTitle } = useLearn();
  const { client, signIn } = useLearnData();
  const id = useId();
  const [token, setToken] = useState(resetToken);
  const [password, setPassword] = useState("");
  const [shown, setShown] = useState(false);
  useEffect(() => setTitle?.(t(R.newTab)), [setTitle, t]);
  const send = useMutation({
    mutationFn: () => client.request<{ readonly token: string }>("/password-reset/confirm", { method: "POST", body: JSON.stringify({ token, password }) }),
    onSuccess: (session) => {
      dropResetToken();
      setPassword("");
      signIn(session.token);
    },
    onError: (error) => {
      if (isDead(error)) dropResetToken();
    },
  });
  const { reset } = send;
  // A newer link put into this very tab changes only the fragment: the page is not loaded again.
  useEffect(() => {
    const onHash = () => {
      const before = resetToken();
      takeResetToken(site);
      if (resetToken() === before) return;
      setToken(resetToken());
      setPassword("");
      reset();
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [site, reset]);
  if (send.isSuccess) {
    return (
      <Page>
        <Heading text={t(R.doneTitle)} moved />
        <p className="la-sub">{t(R.done)}</p>
        <ScreenLink to="aaj" className="ln-btn ln-btn-pri ln-btn-lg">
          {t(R.go)}
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
      </Page>
    );
  }
  const again = (
    <ScreenLink to={FORGOT} className="ln-btn ln-btn-lg">
      {t(R.again)}
    </ScreenLink>
  );
  if (token === null) {
    return (
      <Page>
        <Heading text={t(R.noLinkTitle)} />
        <p className="la-sub">{t(R.noLink)}</p>
        {again}
      </Page>
    );
  }
  const weak = send.error instanceof ApiError && send.error.code === "weak_password";
  if (isDead(send.error)) {
    return (
      <Page>
        <Heading text={t(R.newTitle)} moved />
        <p className="la-error" role="alert">
          {t(R.dead)}
        </p>
        {again}
      </Page>
    );
  }
  return (
    <Page>
      <Heading text={t(R.newTitle)} />
      <p className="la-sub">{t(R.newSub)}</p>
      <form
        className="la-fields"
        aria-label={t(R.newTitle)}
        onSubmit={(event) => {
          event.preventDefault();
          if (!send.isPending) send.mutate();
        }}
      >
        <label className="ln-field">
          <span>{t(R.password)}</span>
          <input
            className="ln-input"
            type={shown ? "text" : "password"}
            autoComplete="new-password"
            autoCapitalize="none"
            spellCheck={false}
            required
            minLength={12}
            maxLength={200}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-describedby={`${id}-hint`}
          />
        </label>
        <span className="ln-faint la-hint" id={`${id}-hint`}>
          {t(A.passwordHint)}
        </span>
        <label className="la-show">
          <input type="checkbox" checked={shown} onChange={(e) => setShown(e.target.checked)} />
          {t(R.show)}
        </label>
        {send.isError ? (
          <p className="la-error" role="alert">
            {t(weak ? R.weak : send.error instanceof ApiError && send.error.status === 429 ? A.tooMany : isNotFound(send.error) ? A.siteMissing : A.failed)}
          </p>
        ) : null}
        <button type="submit" className="ln-btn ln-btn-pri ln-btn-lg" disabled={send.isPending}>
          {t(R.save)}
          <ArrowRight aria-hidden="true" />
        </button>
      </form>
    </Page>
  );
}
