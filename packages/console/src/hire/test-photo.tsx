import { useEffect, useState } from "react";
import { useHire } from "./hire-kit.tsx";

/** One photo of a test. It needs the session to be read, so it comes as an object URL, given back when it leaves the page. */
export function TestPhoto({ attemptId, id, name, when, of }: { attemptId: string; id: string | null; name: string; when: string; of: string }) {
  const { client } = useHire();
  const [url, setUrl] = useState<string | null>(null);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (id === null) return undefined;
    let here = true;
    let made: string | null = null;
    client.photoUrl(attemptId, id).then(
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
  }, [client, attemptId, id]);
  return (
    <li>
      {url === null ? <span className="hd-shot hd-none">{id === null ? "Not taken" : gone ? "Could not be opened" : "Opening…"}</span> : <img className="hd-shot" src={url} alt={`${of}: ${name.toLowerCase()}, ${when.toLowerCase()}`} />}
      <b>{name}</b>
      <span className="hr-mut hr-sm">{when}</span>
    </li>
  );
}
