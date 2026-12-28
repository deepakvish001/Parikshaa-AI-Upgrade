"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";

const MOST = 3;

export type TrayCloth = { id: string; name: string; price: string };

type Compare = {
  chosen: TrayCloth[];
  note: string;
  toggle: (cloth: TrayCloth) => void;
  clear: () => void;
};

const CompareContext = createContext<Compare | null>(null);

export function useCompare(): Compare {
  const compare = useContext(CompareContext);
  if (!compare) throw new Error("useCompare needs a CompareProvider around it");
  return compare;
}

export function CompareProvider({ children }: { children: ReactNode }) {
  const [chosen, setChosen] = useState<TrayCloth[]>([]);
  const [note, setNote] = useState("");

  function change(next: TrayCloth[]) {
    setChosen(next);
    setNote("");
  }

  function toggle(cloth: TrayCloth) {
    if (chosen.some((one) => one.id === cloth.id)) change(chosen.filter((one) => one.id !== cloth.id));
    else if (chosen.length < MOST) change([...chosen, cloth]);
    else setNote("Only three cloths fit in the tray");
  }

  return (
    <CompareContext value={{ chosen, note, toggle, clear: () => change([]) }}>{children}</CompareContext>
  );
}

export function CompareTray() {
  const { chosen, note, toggle, clear } = useCompare();
  const heading = useRef<HTMLHeadingElement>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());

  function remove(cloth: TrayCloth) {
    const at = chosen.indexOf(cloth);
    const neighbour = chosen[at + 1] ?? chosen[at - 1];
    // The neighbour is on the page already, so the focus can move before this button goes.
    const target = neighbour ? buttons.current.get(neighbour.id) : heading.current;
    target?.focus();
    toggle(cloth);
  }

  function clearAll() {
    heading.current?.focus();
    clear();
  }

  return (
    <section className="compare-tray" aria-labelledby="tray-heading">
      <h2 id="tray-heading" ref={heading} tabIndex={-1}>
        Compare tray
      </h2>
      {chosen.length === 0 ? (
        <p className="soft">Nothing to compare yet</p>
      ) : (
        <>
          <ul className="tray-list">
            {chosen.map((cloth) => (
              <li key={cloth.id}>
                <strong>{cloth.name}</strong>
                <p>{cloth.price}</p>
                <button
                  type="button"
                  className="tray-button"
                  ref={(button) => {
                    if (button) buttons.current.set(cloth.id, button);
                    return () => {
                      buttons.current.delete(cloth.id);
                    };
                  }}
                  onClick={() => remove(cloth)}
                >
                  Remove {cloth.name}
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="tray-button" onClick={clearAll}>
            Clear tray
          </button>
        </>
      )}
      <p role="status" className="tray-note">
        {note}
      </p>
    </section>
  );
}
