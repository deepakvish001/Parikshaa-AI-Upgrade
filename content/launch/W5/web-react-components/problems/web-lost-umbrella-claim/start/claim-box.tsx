import type { RefObject } from "react";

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

export default function ClaimBox({ thing, open }: Props) {
  // For now the box is only a part of the row, and it tells the page nothing.
  if (!open) return null;

  return (
    <div className="claim-box">
      <h2>Claim: {thing}</h2>
      <form onSubmit={(event) => event.preventDefault()}>
        <label>
          Name of the owner
          <input autoComplete="off" />
        </label>
        <div className="buttons">
          <button className="main">Give it</button>
          <button type="button">Not now</button>
        </div>
      </form>
    </div>
  );
}
