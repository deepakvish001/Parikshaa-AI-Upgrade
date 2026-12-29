import { useState, type ReactNode } from "react";
import { Button } from "../hire/kit.tsx";
import { time } from "../hire/words.ts";
import { roomError, type RoomError, type RoomsClient, type SafeEntry } from "./client.ts";
import { Card, Failed } from "./room-kit.tsx";

/** A test that opens only in Safe Exam Browser (row 108, lane L6): a way in, made when asked for. */
export default function InSafeBrowser({ client, id, children }: { readonly client: RoomsClient; readonly id: string; readonly children: ReactNode }) {
  const [entry, setEntry] = useState<SafeEntry | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<RoomError | null>(null);
  const ask = async () => {
    setBusy(true);
    setError(null);
    try {
      setEntry(await client.safeBrowser(id));
    } catch (caught) {
      setError(roomError(caught));
    }
    setBusy(false);
  };
  return (
    <Card icon="shield-check" title="This test opens in Safe Exam Browser">
      <p className="hj-sub">It is a free program for Windows, Mac and iPad that shows the test and nothing else until you finish. Nothing starts before you begin the test inside it.</p>
      <ol className="hr-numbers">
        <li>
          Install it from{" "}
          <a className="hj-link" href="https://safeexambrowser.org" target="_blank" rel="noopener noreferrer">
            safeexambrowser.org
          </a>
        </li>
        <li>Close everything else, then come back here</li>
        <li>Press the button. Your test opens there, with no need to sign in again</li>
      </ol>
      <div role="status">{entry === null ? null : <p className="hj-sub">Ready until {time(entry.expiresAt)}, for one opening. If nothing happens, download the file and open it.</p>}</div>
      {error === null ? null : <Failed error={error} />}
      <div className="hj-row hj-wrap">
        {entry === null ? (
          <Button look="primary" busy={busy} onClick={() => void ask()}>
            Get it ready
          </Button>
        ) : (
          <>
            <a className="hj-btn hj-btn-primary" href={entry.open}>
              Open Safe Exam Browser
            </a>
            <a className="hj-btn" href={entry.file} download>
              Download the file
            </a>
            <Button busy={busy} onClick={() => void ask()}>
              Make a new one
            </Button>
          </>
        )}
        {children}
      </div>
    </Card>
  );
}
