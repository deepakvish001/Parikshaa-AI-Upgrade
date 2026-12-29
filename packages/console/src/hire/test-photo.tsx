import { useCallback, useEffect, useState } from "react";
import { useHire } from "./hire-kit.tsx";

/** One photo of a test. It needs the session to be read, so it comes as an object URL, given back when it leaves the page. */
export function TestPhoto({ attemptId, id, name, when, of }: { attemptId: string } & Shown) {
  const { client } = useHire();
  const open = useCallback((photo: string) => client.photoUrl(attemptId, photo), [client, attemptId]);
  return <Photo open={open} id={id} name={name} when={when} of={of} />;
}
/** The same in the final check, whose photos open for whoever holds it, attempts or not. */
export function CheckPhoto({ applicationId, id, name, when, of }: { applicationId: string } & Shown) {
  const { api } = useHire();
  const open = useCallback(async (photo: string) => URL.createObjectURL(await api.finalCheckPhoto(applicationId, photo)), [api, applicationId]);
  return <Photo open={open} id={id} name={name} when={when} of={of} />;
}
interface Shown {
  readonly id: string | null;
  readonly name: string;
  readonly when: string;
  readonly of: string;
}
function Photo({ open, id, name, when, of }: { open: (photo: string) => Promise<string> } & Shown) {
  const [url, setUrl] = useState<string | null>(null);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (id === null) return undefined;
    let here = true;
    let made: string | null = null;
    open(id).then(
      (u) => {
        made = u;
        if (here) setUrl(u);
        else URL.revokeObjectURL(u);
      },
      () => here && setGone(true),
    );
    return () => {
      here = false;
      if (made !== null) URL.revokeObjectURL(made);
    };
  }, [open, id]);
  return (
    <li>
      {url === null ? <span className="hd-shot hd-none">{id === null ? "Not taken" : gone ? "Could not be opened" : "Opening…"}</span> : <img className="hd-shot" src={url} alt={`${of}: ${name.toLowerCase()}, ${when.toLowerCase()}`} />}
      <b>{name}</b>
      <span className="hr-mut hr-sm">{when}</span>
    </li>
  );
}
