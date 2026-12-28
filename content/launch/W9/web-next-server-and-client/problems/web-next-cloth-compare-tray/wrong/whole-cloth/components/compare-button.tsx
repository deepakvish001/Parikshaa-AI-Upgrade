"use client";

import { useCompare } from "@/components/compare-tray";
import type { Cloth } from "@/lib/cloths";

export function CompareButton({ cloth, price }: { cloth: Cloth; price: string }) {
  const { chosen, toggle } = useCompare();
  const pressed = chosen.some((one) => one.id === cloth.id);

  return (
    <button type="button" className="compare-button" aria-pressed={pressed} onClick={() => toggle({ id: cloth.id, name: cloth.name, price })}>
      Compare {cloth.name}
    </button>
  );
}
