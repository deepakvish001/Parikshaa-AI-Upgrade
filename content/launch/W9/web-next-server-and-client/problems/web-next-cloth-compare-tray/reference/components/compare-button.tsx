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
