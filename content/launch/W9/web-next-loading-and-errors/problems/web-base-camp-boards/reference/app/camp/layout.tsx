import type { ReactNode } from "react";
import { CampLinks } from "@/components/camp-links";

export default function CampLayout({ children, radio, weather }: { children: ReactNode; radio: ReactNode; weather: ReactNode }) {
  return (
    <main>
      <CampLinks />
      {children}
      <div className="boards">
        {radio}
        {weather}
      </div>
    </main>
  );
}
