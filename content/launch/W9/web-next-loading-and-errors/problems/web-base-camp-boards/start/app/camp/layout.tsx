import type { ReactNode } from "react";
import { CampLinks } from "@/components/camp-links";

export default function CampLayout({ children }: { children: ReactNode; radio: ReactNode; weather: ReactNode }) {
  return (
    <main>
      <CampLinks />
      {children}
    </main>
  );
}
