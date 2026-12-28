"use client";

import { useCompare, type TrayCloth } from "@/components/compare-tray";

export function CompareButton({ cloth }: { cloth: TrayCloth }) {
  const { chosen, toggle } = useCompare();
  const pressed = chosen.some((one) => one.id === cloth.id);

  return (
    <button type="button" className="compare-button" aria-pressed={pressed} onClick={() => toggle(cloth)}>
      Compare {cloth.name}
    </button>
  );
}

type CompareCardProps = { cloth: TrayCloth; weaver: string; place: string };

export function CompareCard({ cloth, weaver, place }: CompareCardProps) {
  return (
    <li>
      <h2>{cloth.name}</h2>
      <p className="soft">{`Woven by ${weaver}, ${place}`}</p>
      <p className="price">{cloth.price}</p>
      <CompareButton cloth={cloth} />
    </li>
  );
}
