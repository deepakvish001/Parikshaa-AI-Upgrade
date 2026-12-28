import { useLayoutEffect } from "react";
import { listDrawn } from "./meter";
import { people, type Person } from "./people";

interface Props {
  /** Names with these letters are shown; big or small and the spaces at the ends do not matter. */
  text: string;
  onNote: (person: Person) => void;
}

export default function NameList({ text, onNote }: Props) {
  useLayoutEffect(() => listDrawn(text));

  const wanted = text.trim().toLowerCase();
  const found = people.filter((person) => person.name.toLowerCase().includes(wanted));

  return (
    <>
      <p className="found" id="found" aria-live="polite">{`${found.length} of ${people.length} names`}</p>
      {found.length === 0 ? (
        <p className="none">No such name in the book</p>
      ) : (
        <ul className="names">
          {found.map((person) => (
            <li key={person.number}>
              <span>{person.name}<small>{person.street}</small></span>
              <span className="number">{person.number}</span>
              <button type="button" aria-label={`Note ${person.name}`} onClick={() => onNote(person)}>Note</button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
