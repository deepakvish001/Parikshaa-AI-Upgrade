import type { ReactNode } from "react";
import Image from "next/image";
import "./globals.css";

export const metadata = { title: "Nadipur Today" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="masthead">
          <div>
            <Image src="/logo.svg" alt="Logo of Nadipur Today" width={48} height={48} loading="eager" />
            <span className="name">Nadipur Today</span>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
