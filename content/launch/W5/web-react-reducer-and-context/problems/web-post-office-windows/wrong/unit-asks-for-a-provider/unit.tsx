import { createContext, useContext, type ReactNode } from "react";
import type { UnitName } from "./office";

const UnitContext = createContext<UnitName | null>(null);

export function Unit({ name, children }: { name: UnitName; children: ReactNode }) {
  return <UnitContext value={name}>{children}</UnitContext>;
}

export function useUnit(): UnitName {
  const unit = useContext(UnitContext);
  if (unit === null) throw new Error("This part needs a Unit around it.");
  return unit;
}
