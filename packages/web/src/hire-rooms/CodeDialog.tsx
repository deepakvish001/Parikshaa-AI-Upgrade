import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Dialog } from "@parikshaa/brand/ui";
import { roomError, type RoomError, type RoomsClient } from "./client.ts";

/**
 * A step confirmed with a code from the candidate's own mail (docs/HIRE-V2.md §10 S13, B31): the code is sent as this
 * opens, and what is confirmed happens once, when the right one is entered.
 */

/** Another code is asked for no sooner than this. */
const AGAIN_S = 30;

export function CodeDialog({
  title,
  children,
  confirm,
  tone,
  email,
  client,
  ready = true,
  onConfirm,
  onClose,
  onSignIn,
}: {
  readonly title: string;
  readonly children: ReactNode;
  readonly confirm: string;
  readonly tone: "grn" | "dng";
  readonly email: string;
  readonly client: RoomsClient;
  /** Whether what the dialog asks besides the code is answered. */
  readonly ready?: boolean;
  /** Does it; a throw is shown here. */
  readonly onConfirm: (code: string) => Promise<void>;
  readonly onClose: () => void;
  readonly onSignIn: () => void;
}) {
  const [mail, setMail] = useState<"sending" | "sent" | "failed">("sending");
  const [wait, setWait] = useState(0);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<RoomError | null>(null);
  const box = useRef<HTMLInputElement>(null);
  const asked = useRef(false);

  const send = async () => {
    setMail("sending");
    setError(null);
    try {
      await client.stepUp();
      setMail("sent");
      setWait(AGAIN_S);
    } catch (caught) {
      setMail("failed");
      setError(roomError(caught));
    }
  };
  useEffect(() => {
    if (asked.current) return;
    asked.current = true;
    void send();
    // Once, as it opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (wait <= 0) return;
    const timer = setTimeout(() => setWait((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (busy || code.length !== 6 || !ready) return;
    setBusy(true);
    setError(null);
    try {
      await onConfirm(code);
    } catch (caught) {
      const failed = roomError(caught);
      setError(failed);
      if (failed.is("code")) setCode("");
      setBusy(false);
      box.current?.focus();
    }
  };

  return (
    <Dialog label={title} onClose={onClose} dismissable={!busy}>
      <form onSubmit={(event) => void submit(event)}>
        <div className="bh">
          <h2>{title}</h2>
        </div>
        <div className="bb stackg">
          {children}
          <p className="sub" role="status">
            {mail === "sending" ? "Sending a code to your email…" : mail === "sent" ? `We sent a six-digit code to ${email}. It works for 10 minutes.` : "The code was not sent."}
          </p>
          <label className="fl1 code6">
            <span>Code from the email</span>
            <input
              ref={box}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={7}
              value={code}
              readOnly={busy}
              aria-invalid={error?.is("code") === true}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
            />
          </label>
          {error === null ? null : (
            <p className="err" role="alert">
              {error.kind === "offline" ? "You are not connected. Try again once you are back." : error.kind === "server" && error.code !== "email_not_configured" ? "Something went wrong on our side. Try again in a moment." : error.message.replace(/([^.])$/, "$1.")}
              {error.kind === "signed_out" ? (
                <>
                  {" "}
                  <button type="button" className="btn s" onClick={onSignIn}>
                    Sign in
                  </button>
                </>
              ) : null}
            </p>
          )}
          <button type="button" className="btn s" style={{ justifySelf: "start" }} disabled={busy || mail === "sending" || wait > 0} onClick={() => void send()}>
            {wait > 0 ? `Send another code in ${wait} s` : "Send another code"}
          </button>
        </div>
        <div className="sh-f">
          <span className="grow" />
          <button type="button" className="btn" disabled={busy} onClick={onClose}>
            Not now
          </button>
          <button type="submit" className={`btn ${tone}`} disabled={busy || code.length !== 6 || !ready}>
            {busy ? "One moment…" : confirm}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
