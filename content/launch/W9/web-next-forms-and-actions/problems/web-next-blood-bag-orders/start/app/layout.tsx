import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "Bags for Sunday's camp" };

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
