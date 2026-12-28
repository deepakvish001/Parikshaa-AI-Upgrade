import type { ReactNode } from "react";
import FairLinks from "@/components/fair-links";
import NotesBox from "@/components/notes-box";
import "./globals.css";

export const metadata = { title: "Nagpur Handloom Fair" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="site-name">Nagpur Handloom Fair</div>
          <FairLinks />
        </header>
        <NotesBox />
        {children}
      </body>
    </html>
  );
}
