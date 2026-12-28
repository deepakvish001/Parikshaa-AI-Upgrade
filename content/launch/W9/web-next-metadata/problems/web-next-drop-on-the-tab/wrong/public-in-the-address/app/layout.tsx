import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: { default: "Raktdaan Camp", template: "%s · Raktdaan Camp" },
  icons: "/public/drop.svg",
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
