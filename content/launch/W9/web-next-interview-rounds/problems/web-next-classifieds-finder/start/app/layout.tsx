import type { ReactNode } from "react";
import Link from "next/link";
import { ScreenButtons } from "@/components/screen-buttons";
import "./globals.css";

export const metadata = { title: "Nadipur Today" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="masthead">
          <div>
            <Link className="name" href="/">
              Nadipur Today
            </Link>
            <ScreenButtons />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
