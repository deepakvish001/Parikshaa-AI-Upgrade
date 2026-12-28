import { createContext, useContext, type ReactNode } from "react";
import type { UnitName } from "./office";

const UnitContext = createContext<UnitName>("kg");

export function Unit({ name, children }: { name: UnitName; children: ReactNode }) {
  return <UnitContext value={name}>{children}</UnitContext>;
}

export function useUnit(): UnitName {
  return useContext(UnitContext);
}
