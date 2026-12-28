import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Raktdaan Camp, Nashik",
  description: "Give blood on Sunday, 10 January, at the Town Hall in Nashik.",
};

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
