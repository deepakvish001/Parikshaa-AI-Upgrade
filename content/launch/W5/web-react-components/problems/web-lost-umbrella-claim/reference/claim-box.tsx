import { useEffect, useId, useRef, useState } from "react";
import type { RefObject, SubmitEvent } from "react";

interface Props {
  /** The name of the thing, for example "Black umbrella". */
  thing: string;
  /** The page wants the box to be open. */
  open: boolean;
  /** Tells the page that the box is closed and nobody claimed the thing. */
  onClose: () => void;
  /** Tells the page whose thing it is. The page then sets `open` to false. */
  onClaim: (name: string) => void;
  /** The heading of the page: the focus goes here if the Claim button is gone. */
  rest: RefObject<HTMLElement | null>;
}

export default function ClaimBox({ thing, open, onClose, onClaim, rest }: Props) {
  const box = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // The dialog follows the page: it opens when `open` becomes true and closes when that ends.
  useEffect(() => {
    const dialog = box.current;
    if (!open || dialog === null) return;
    const opener = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close(); // The browser gives the focus back to the button that opened the box.
      if (!opener?.isConnected) rest.current?.focus();
    };
  }, [open, rest]);

  return (
    <dialog ref={box} className="claim-box" aria-labelledby={titleId} onClose={onClose}>
      <h2 id={titleId}>Claim: {thing}</h2>
      {open && <ClaimForm onClose={onClose} onClaim={onClaim} />}
    </dialog>
  );
}

/** Is on the page only while the box is open, so it starts empty each time. */
function ClaimForm({ onClose, onClaim }: Pick<Props, "onClose" | "onClaim">) {
  const [name, setName] = useState("");
  const [missing, setMissing] = useState(false);
  const field = useRef<HTMLInputElement>(null);

  function give(event: SubmitEvent) {
    event.preventDefault();
    if (name.trim() !== "") return onClaim(name.trim());
    setMissing(true);
    field.current?.focus();
  }

  return (
    <form onSubmit={give}>
      <label>
        Name of the owner
        <input ref={field} autoComplete="off" value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      {missing && <p role="alert">Write a name first</p>}
      <div className="buttons">
        <button className="main">Give it</button>
        <button type="button" onClick={onClose}>Not now</button>
      </div>
    </form>
  );
}
