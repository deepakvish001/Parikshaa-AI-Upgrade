import { useId, useState } from "react";
import { createPortal } from "react-dom";

interface Props {
  onAdd: (address: string) => void;
  onClose: () => void;
}

/** The panel with a form of its own, drawn in #layer. */
export default function AddressPanel({ onAdd, onClose }: Props) {
  const [address, setAddress] = useState("");
  const titleId = useId();

  function add() {
    if (address.trim() !== "") onAdd(address.trim());
  }

  return createPortal(
    <div
      className="panel"
      role="dialog"
      aria-labelledby={titleId}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <h2 id={titleId}>New address</h2>
      <div className="form">
        <label>
          Address
          <input autoFocus autoComplete="off" value={address} onChange={(event) => setAddress(event.target.value)} />
        </label>
        <div className="buttons">
          <button type="button" className="main" onClick={add}>Add address</button>
          <button type="button" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>,
    document.getElementById("layer")!,
  );
}
