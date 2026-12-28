import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Raktdaan Camp",
  icons: "/drop.svg",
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
