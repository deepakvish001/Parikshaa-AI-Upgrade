import type { ReactNode } from "react";
import { SiteMenu } from "@/components/site-menu";
import "./globals.css";

export const metadata = { title: "Nagpur Handloom Fair" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="site-name">Nagpur Handloom Fair</div>
          <SiteMenu />
        </header>
        {children}
      </body>
    </html>
  );
}
