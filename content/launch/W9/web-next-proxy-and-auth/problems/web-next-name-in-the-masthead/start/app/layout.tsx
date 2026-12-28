import type { ReactNode } from "react";
import { Masthead } from "@/components/masthead";
import { SideBox } from "@/components/side-box";
import "./globals.css";

export const metadata = { title: "Nadipur Today" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Masthead />
        <div className="columns">
          {children}
          <SideBox />
        </div>
        <footer>
          Try the site as <a href="/as/meera">Meera</a>, as <a href="/as/irfan">Irfan</a> or <a href="/as/nobody">signed out</a>
        </footer>
      </body>
    </html>
  );
}
