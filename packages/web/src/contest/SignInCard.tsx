import { useId, useState, type FormEvent } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { CircleAlert, LogIn } from "lucide-react";
import { Seg } from "@parikshaa/brand/kit";
import { ApiError } from "../api.ts";
import { contestKey, useContest } from "./context.tsx";
import { FORGOT, resetOffer } from "../learn/reset-link.ts";
import { leaveForGoogle } from "../practice/client.ts";
import { keepReturn } from "./routes.ts";

/**
 * Signing in on a contest's brief (docs/learn/CONTEST.md §2.1 step 2), with the practice site's own endpoints: the
 * session is kept where Learn keeps it, so the learner is signed in to both. Google's sign-in always comes back to the
 * site's root; the contest page keeps its own path first (routes.ts `keepReturn`) and is brought back to it.
 */

/** Why a sign-in or sign-up was refused, in the learner's words. */
export function refusalOf(error: unknown): string {
  if (!(error instanceof ApiError)) return "Could not reach Parikshaa. Check the connection and try again.";
  if (error.code === "sign_in_failed") return "That email and password do not match an account here.";
  if (error.code === "email_taken") return "An account already uses this email. Sign in instead.";
  if (error.code === "too_many_attempts" || error.status === 429) return "Too many tries. Wait a minute, then try again.";
  if (error.code === "invalid" || error.status === 400 || error.status === 422) return "Check the email, and a password of at least 8 characters.";
  return "Signing in did not work. Try again in a moment.";
}

export function SignInCard({ failed = false }: { readonly failed?: boolean }) {
  const { site, practice, signIn, pathname } = useContest();
  const id = useId();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const options = useQuery({ queryKey: contestKey(site, "sign-in-options"), queryFn: () => practice.signInOptions(), staleTime: Infinity });
  const send = useMutation({
    mutationFn: () => (mode === "signin" ? practice.signIn(email.trim(), password) : practice.signUp(name.trim(), email.trim(), password)),
    onSuccess: (session) => signIn(session.token),
  });
  const forgot = mode === "signin" ? resetOffer(options.data) : null;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!send.isPending) send.mutate();
  };
  const google = () => {
    keepReturn(site, pathname);
    leaveForGoogle(site);
    window.location.assign(practice.googleUrl);
  };

  return (
    <div className="ct-signin">
      <p className="ct-muted">Sign in to register. It is the same account as Learn.</p>
      {failed ? (
        <p className="ct-field-error" role="alert">
          <CircleAlert aria-hidden="true" />
          Google sign-in did not finish. Try again, or use your email.
        </p>
      ) : null}
      {options.data?.google === true ? (
        <>
          <button type="button" className="ct-btn ct-btn-block" onClick={google}>
            <LogIn aria-hidden="true" />
            Continue with Google
          </button>
          <p className="ct-or" aria-hidden="true">
            or
          </p>
        </>
      ) : null}
      <Seg
        label="Sign in or create an account"
        value={mode}
        onChange={(next) => {
          setMode(next);
          send.reset();
        }}
        items={[
          { id: "signin", label: "Sign in" },
          { id: "signup", label: "Create account" },
        ]}
      />
      <form className="ct-form" onSubmit={submit} aria-label={mode === "signin" ? "Sign in" : "Create account"}>
        {mode === "signup" ? (
          <div className="ct-field">
            <label htmlFor={`${id}-name`}>Your name</label>
            <input id={`${id}-name`} autoComplete="name" required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
        ) : null}
        <div className="ct-field">
          <label htmlFor={`${id}-email`}>Email</label>
          <input id={`${id}-email`} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="ct-field">
          <label htmlFor={`${id}-password`}>Password</label>
          <input
            id={`${id}-password`}
            type="password"
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
            required
            minLength={mode === "signup" ? 8 : undefined}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {send.isError ? (
          <p className="ct-field-error" role="alert">
            <CircleAlert aria-hidden="true" />
            {refusalOf(send.error)}
          </p>
        ) : null}
        <button type="submit" className="ct-btn ct-btn-pri ct-btn-block" disabled={send.isPending} aria-busy={send.isPending || undefined}>
          {send.isPending ? "One moment…" : mode === "signin" ? "Sign in" : "Create account"}
        </button>
        {forgot === null ? null : (
          <p className="ct-small">
            {forgot === "page" ? (
              <a href={`/practice/${site}/${FORGOT}`}>Forgot password?</a>
            ) : (
              <>
                Forgot your password? Write to <a href={`mailto:${forgot.email}`}>{forgot.email}</a>
              </>
            )}
          </p>
        )}
        {mode === "signup" ? <p className="ct-small ct-muted">We email you a link to confirm the address: a contest needs a confirmed email.</p> : null}
      </form>
    </div>
  );
}
