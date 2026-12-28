import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "Nagpur Handloom Fair" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="site-name">Nagpur Handloom Fair</div>
          <nav className="site-nav" aria-label="Site">
            <a href="/">Home</a>
            <a href="/timings">Timings</a>
            <a href="/reach-us">Reach us</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">Reshimbagh Ground, Nagpur 440009</footer>
      </body>
    </html>
  );
}
