import type { ReactNode } from "react";
import type { UnitName } from "./office";

export function Unit({ children }: { name: UnitName; children: ReactNode }) {
  return <>{children}</>;
}

export function useUnit(): UnitName {
  return "kg";
}
