import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Ask, Button, Field } from "../hire/kit.tsx";
import { useMe } from "../hire/queries.ts";
import { roomError, type RoomError, type RoomsClient } from "./client.ts";
import { sentence } from "./room-kit.tsx";

/**
 * A step confirmed with a code from the candidate's own mail (docs/HIRE-V2.md §10 S13, B31): the code is sent as this
 * opens, and what is confirmed happens once, when the right one is entered.
 */

/** Another code is asked for no sooner than this. */
const AGAIN_S = 30;
const FORM = "hr-code-form";

export function CodeAsk({
  title,
  keep = "Not now",
  children,
  confirm,
  look,
  rooms,
  ready = true,
  onConfirm,
  onClose,
}: {
  readonly title: string;
  /** The button that changes nothing. */
  readonly keep?: string;
  readonly children: ReactNode;
  readonly confirm: string;
  readonly look: "go" | "danger";
  readonly rooms: RoomsClient;
  /** Whether what is asked besides the code is answered. */
  readonly ready?: boolean;
  /** Does it; a throw is shown here. */
  readonly onConfirm: (code: string) => Promise<void>;
  readonly onClose: () => void;
}) {
  const me = useMe();
  const [mail, setMail] = useState<"sending" | "sent" | "failed">("sending");
  const [wait, setWait] = useState(0);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<RoomError | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const asked = useRef(false);

  const send = async () => {
    setMail("sending");
    setError(null);
    try {
      await rooms.stepUp();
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
      form.current?.querySelector<HTMLInputElement>("input")?.focus();
    }
  };

  return (
    <Ask
      title={title}
      onClose={onClose}
      busy={busy}
      foot={
        <>
          <Button disabled={busy} onClick={onClose}>
            {keep}
          </Button>
          <Button type="submit" form={FORM} look={look} busy={busy} disabled={!busy && (code.length !== 6 || !ready)}>
            {busy ? "One moment…" : confirm}
          </Button>
        </>
      }
    >
      <form id={FORM} ref={form} className="hj-form" onSubmit={(event) => void submit(event)}>
        {children}
        <p className="hj-sub" role="status">
          {mail === "sending" ? "Sending a code to your email…" : mail === "sent" ? `We sent a six-digit code to ${me.data?.email ?? "your email"}. It works for 10 minutes.` : "The code was not sent."}
        </p>
        <div className="hr-six">
          <Field
            label="Code from the email"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={7}
            value={code}
            readOnly={busy}
            onValue={(next) => setCode(next.replace(/\D/g, "").slice(0, 6))}
          />
        </div>
        {error === null ? null : (
          <p className="hj-error" role="alert">
            {error.kind === "offline" ? "You are not connected. Try again once you are back." : sentence(error.message)}
          </p>
        )}
        <div>
          <Button size="s" disabled={busy || mail === "sending" || wait > 0} onClick={() => void send()}>
            {wait > 0 ? `Send another code in ${wait} s` : "Send another code"}
          </Button>
        </div>
      </form>
    </Ask>
  );
}
