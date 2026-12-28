import { useRef, useState } from "react";
import AddressPanel from "./address-panel";
import { knownPlaces } from "./shop";

interface Props {
  /** The place that is chosen. The order form keeps it. */
  place: string;
  /** Tells the order form which place is chosen now. */
  onPlace: (place: string) => void;
}

/** Stands inside the order form. */
export default function PlaceField({ place, onPlace }: Props) {
  const [places, setPlaces] = useState(knownPlaces);
  const [adding, setAdding] = useState(false);
  const select = useRef<HTMLSelectElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  function add(address: string) {
    if (!places.includes(address)) setPlaces([...places, address]);
    onPlace(address);
    setAdding(false);
    select.current?.focus();
  }

  function close() {
    setAdding(false);
    opener.current?.focus();
  }

  return (
    <div className="field wide">
      <label htmlFor="place">Deliver to</label>
      <div className="place">
        <select id="place" ref={select} value={place} onChange={(event) => onPlace(event.target.value)}>
          {places.map((name) => <option key={name}>{name}</option>)}
        </select>
        <button type="button" ref={opener} aria-haspopup="dialog" onClick={() => setAdding(true)}>New address</button>
      </div>
      {adding && <AddressPanel onAdd={add} onClose={close} />}
    </div>
  );
}
