import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "Pagdandi Trekking Club" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="club">
          <strong>Pagdandi Trekking Club</strong>
        </header>
        {children}
      </body>
    </html>
  );
}
