import { knownPlaces } from "./shop";

interface Props {
  /** The place that is chosen. The order form keeps it. */
  place: string;
  /** Tells the order form which place is chosen now. */
  onPlace: (place: string) => void;
}

/** Stands inside the order form. */
export default function PlaceField({ place, onPlace }: Props) {
  // The button does nothing yet. The panel is ready to be used in address-panel.tsx.
  return (
    <div className="field wide">
      <label htmlFor="place">Deliver to</label>
      <div className="place">
        <select id="place" value={place} onChange={(event) => onPlace(event.target.value)}>
          {knownPlaces.map((name) => <option key={name}>{name}</option>)}
        </select>
        <button type="button">New address</button>
      </div>
    </div>
  );
}
