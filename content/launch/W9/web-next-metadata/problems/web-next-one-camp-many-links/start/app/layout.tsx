import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://raktdaan.example"),
  title: { default: "Raktdaan Camp", template: "%s · Raktdaan Camp" },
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
