import { useState, type ReactNode } from "react";
import type { Briefing } from "../api.ts";
import { Button } from "../hire/kit.tsx";
import { useMe } from "../hire/queries.ts";
import { hrefs } from "../hire/routes.ts";
import { moment, plural } from "../hire/words.ts";
import { needsCamera } from "./devices.tsx";
import { Mark } from "./icons.tsx";
import { Card, minutesOf } from "./room-kit.tsx";

/** On a phone: the test wants a computer (P12). `onPhone`: it could still be taken here. */
export default function OnComputer({ brief, onPhone, children }: { readonly brief: Briefing; readonly onPhone?: () => void; readonly children: ReactNode }) {
  const me = useMe();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${hrefs.applications}`);
      setCopied(true);
    } catch {
      // The address is on the page to read.
    }
  };
  return (
    <Card icon="laptop" title="Open this on a computer">
      <p className="hj-sub">
        This test takes {plural(minutesOf(brief.durationMs), "minute")} and needs a laptop or desktop with Chrome or Edge{needsCamera(brief.proctoring) ? ", and a camera" : ""}. Nothing has started yet.
      </p>
      <ol className="hr-numbers">
        <li>
          On the computer, open <b>{`${window.location.host}${hrefs.applications}`}</b>
        </li>
        <li>Sign in {me.data === undefined ? "with the email you applied from" : <>as <b>{me.data.email}</b></>}</li>
        <li>Open this test before {moment(brief.closesAt)}</li>
      </ol>
      <div className="hj-row hj-wrap">
        <Button look="primary" onClick={() => void copy()}>
          <Mark name={copied ? "check" : "copy"} />
          <span aria-live="polite">{copied ? "Copied" : "Copy the address"}</span>
        </Button>
        {children}
        {onPhone === undefined ? null : <Button onClick={onPhone}>Take it on this phone</Button>}
      </div>
    </Card>
  );
}
