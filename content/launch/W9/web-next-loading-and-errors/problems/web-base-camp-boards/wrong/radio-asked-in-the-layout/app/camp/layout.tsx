import type { ReactNode } from "react";
import { CampLinks } from "@/components/camp-links";
import { radioCalls } from "@/lib/camp";

export default async function CampLayout({ children, radio, weather }: { children: ReactNode; radio: ReactNode; weather: ReactNode }) {
  const calls = await radioCalls();
  return (
    <main>
      <CampLinks />
      {children}
      <p className="soft">{calls.length} calls today</p>
      <div className="boards">
        {radio}
        {weather}
      </div>
    </main>
  );
}
