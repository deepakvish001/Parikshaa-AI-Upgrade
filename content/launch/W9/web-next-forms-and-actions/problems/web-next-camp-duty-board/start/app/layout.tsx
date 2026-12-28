import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "Sunday's duties" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="bar">Raktdaan Camp</header>
        {children}
      </body>
    </html>
  );
}
