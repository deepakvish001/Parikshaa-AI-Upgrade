import { useRef, useState } from "react";
import ClaimBox from "./claim-box";
import { found } from "./found";

export default function Desk() {
  // The page alone decides which box is open: the id of the thing, or null for none.
  const [claiming, setClaiming] = useState<string | null>(null);
  // Who took what, by the id of the thing.
  const [owners, setOwners] = useState<Record<string, string>>({});
  const title = useRef<HTMLHeadingElement>(null);

  return (
    <>
      <header>
        <h1 id="title" ref={title} tabIndex={-1}>Lost and found</h1>
        <p>Ambapur station, open 8 am to 8 pm</p>
      </header>
      <ul className="things">
        {found.map((thing) => (
          <li key={thing.id} className="thing">
            <div>
              <strong>{thing.name}</strong>
              <span>{thing.where}</span>
            </div>
            {owners[thing.id] === undefined ? (
              <button type="button" aria-label={`Claim ${thing.name}`} onClick={() => setClaiming(thing.id)}>Claim</button>
            ) : (
              <p className="given">Given to {owners[thing.id]}</p>
            )}
            <ClaimBox
              thing={thing.name}
              open={claiming === thing.id}
              onClose={() => setClaiming(null)}
              onClaim={(name) => {
                setOwners({ ...owners, [thing.id]: name });
                setClaiming(null);
              }}
              rest={title}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
