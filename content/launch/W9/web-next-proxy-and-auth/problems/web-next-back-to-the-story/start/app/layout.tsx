import type { ReactNode } from "react";
import Link from "next/link";
import { signOut } from "@/app/sign-out/action";
import { currentPerson } from "@/lib/person";
import "./globals.css";

export const metadata = { title: "Nadipur Today" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const person = await currentPerson();
  return (
    <html lang="en">
      <body>
        <header className="masthead">
          <div>
            <Link className="name" href="/">
              Nadipur Today
            </Link>
            {person ? (
              <form action={signOut}>
                <span>{person.name}</span>
                <button className="quiet">Sign out</button>
              </form>
            ) : (
              <Link href="/sign-in">Sign in</Link>
            )}
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
