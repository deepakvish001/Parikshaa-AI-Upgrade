import { useMutation } from "@tanstack/react-query";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { HireError } from "./client.ts";
import { useHire } from "./context.tsx";
import { FromLearn } from "./learn-record.tsx";
import { Box, Button, Field, Note, Refused, Tick } from "./kit.tsx";
import { useTitle } from "./title.ts";

/** A code from the mail, as it is typed or pasted: its digits alone. */
export const digits = (typed: string): string => typed.replace(/\D/g, "").slice(0, 6);

/**
 * Signing in with a code sent by email (§10 S5, S19): the address, then the six digits. Whether the address has an
 * account is never said: there is one from the first code entered.
 */
export function SignIn({ why, onIn }: { readonly why?: ReactNode; readonly onIn?: () => void }) {
  const { client, signIn, ended } = useHire();
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [keep, setKeep] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const send = useMutation({
    mutationFn: (to: string) => client.sendCode(to),
    onSuccess: (_, to) => {
      setSentTo(to);
      setCode("");
      verify.reset();
    },
  });
  const verify = useMutation({
    mutationFn: () => client.verify(sentTo!, code, keep),
    onSuccess: (session) => {
      signIn(session);
      onIn?.();
    },
  });

  const focusField = () => form.current?.querySelector<HTMLInputElement>("input")?.focus();
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (send.isPending || verify.isPending) return;
    setProblem(null);
    if (sentTo === null) {
      const to = email.trim();
      if (!/^\S+@\S+\.\S+$/.test(to)) {
        setProblem("Write your whole email address, such as asha@example.com.");
        focusField();
      } else send.mutate(to);
    } else if (code.length !== 6) {
      setProblem("The code has six digits.");
      focusField();
    } else verify.mutate(undefined, { onError: focusField });
  };

  return (
    <div className="hj-form">
      {sentTo === null ? <FromLearn onIn={onIn} /> : null}
      <form ref={form} onSubmit={submit} noValidate>
        <Box
          title={sentTo === null ? "Sign in with your email" : "Enter the code"}
          foot={
            sentTo === null ? (
              <Button type="submit" look="primary" icon="mail" busy={send.isPending}>
                Email me a code
              </Button>
            ) : (
              <>
                <Button type="submit" look="primary" busy={verify.isPending}>
                  Sign in
                </Button>
                <Button busy={send.isPending} onClick={() => send.mutate(sentTo)}>
                  Send a new code
                </Button>
                <Button
                  onClick={() => {
                    setSentTo(null);
                    setProblem(null);
                    send.reset();
                    verify.reset();
                  }}
                >
                  Use another email
                </Button>
              </>
            )
          }
        >
          {ended && sentTo === null ? <Note tone="wait">You were signed out. Sign in again to go on.</Note> : null}
          {sentTo === null ? (
            <>
              {why === undefined ? null : <p className="hj-sub">{why}</p>}
              <Field label="Email" type="email" name="email" autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck={false} maxLength={200} value={email} onValue={setEmail} error={problem} hint="No password: we send a code each time. New here? The first code makes your account." />
              {send.isError ? <Refused error={send.error} /> : null}
            </>
          ) : (
            <>
              <p className="hj-sub" role="status">
                We have sent a code to <b>{sentTo}</b>. It works for 10 minutes. Look in spam too.
              </p>
              <Field label="Six-digit code" name="code" autoComplete="one-time-code" inputMode="numeric" autoFocus value={code} onValue={(typed) => setCode(digits(typed))} error={problem} />
              <Tick checked={keep} onChecked={setKeep} hint="Leave it off on a shared or college computer: you are then signed out when you close the tab.">
                Keep me signed in on this device
              </Tick>
              {verify.isError ? <Refused error={verify.error} /> : null}
              {send.isError && !(verify.error instanceof HireError) ? <Refused error={send.error} /> : null}
            </>
          )}
        </Box>
      </form>
    </div>
  );
}

/** Signing in as a page of its own, where a page of the candidate's was asked for. */
export function SignInPage({ title, why }: { /** The page asked for: the tab keeps its name. */ readonly title: string; readonly why: string }) {
  // Search engines have no business with a candidate's own pages.
  useTitle(title, { noindex: true });
  return (
    <div className="hj-pg hj-pg-narrow">
      <h1>Sign in to Parikshaa Jobs</h1>
      <SignIn why={why} />
    </div>
  );
}
