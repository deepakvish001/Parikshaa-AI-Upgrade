import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { Name } from "../learn/logo.tsx";
import { useTheme } from "../look.ts";
import { useHire } from "./context.tsx";
import { Icon } from "./icons.tsx";
import { ButtonLink, Link } from "./kit.tsx";
import { useApplications, useMe } from "./queries.ts";
import { hrefs, type HireRoute } from "./routes.ts";
import { standingOf } from "./words.ts";

/** Two letters for the round picture: of the name, else of the address. */
export function lettersOf(name: string): string {
  const parts = name.trim().split(/\s+/);
  const letters = parts.length > 1 ? `${[...parts[0]!][0]}${[...parts[parts.length - 1]!][0]}` : [...name.trim()].slice(0, 2).join("");
  return letters.toUpperCase();
}

const HERE: Partial<Record<HireRoute["page"], "applications" | "profile">> = { applications: "applications", application: "applications", room: "applications", check: "applications", profile: "profile" };

/** The mock's frame: the side bar with the candidate's two pages, the top bar, the page, and the foot. */
export function Shell({ route, main, children }: { readonly route: HireRoute; readonly main: Ref<HTMLElement>; readonly children: ReactNode }) {
  const { signedIn, client, forget } = useHire();
  const { dark, choose } = useTheme();
  const applications = useApplications();
  const me = useMe();
  const [menu, setMenu] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const waiting = applications.data?.filter((a) => standingOf(a).waiting).length ?? 0;
  const here = HERE[route.page];
  const who = me.data === undefined ? "" : (me.data.name ?? me.data.email);

  useEffect(() => {
    if (!menu) return;
    closer.current?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") shut();
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [menu]);
  const shut = () => {
    setMenu(false);
    opener.current?.focus();
  };
  const signOut = () => {
    // Forgotten here whatever the server says; it ends the session on its side when it hears.
    void client.signOut().catch(() => undefined);
    forget();
    setMenu(false);
  };
  const theme = (
    <button type="button" className="hj-ib" aria-label={dark ? "Use the light theme" : "Use the dark theme"} onClick={() => choose(dark ? "light" : "dark")}>
      <Icon name={dark ? "sun" : "moon"} />
    </button>
  );

  return (
    <div className="hire">
      <a className="hj-skip" href="#main">
        Skip to the page
      </a>
      <div className={menu ? "hj-app hj-app-menu" : "hj-app"}>
        <div className="hj-shade" onClick={shut} />
        <aside className="hj-side" aria-label="Menu">
          <div className="hj-side-h">
            <Link to={hrefs.applications} aria-label="Parikshaa Jobs" onClick={() => setMenu(false)}>
              <Name />
            </Link>
            <button type="button" ref={closer} className="hj-ib hj-only-phone" aria-label="Close the menu" onClick={shut}>
              <Icon name="x" />
            </button>
          </div>
          <nav aria-label="Pages" onClick={() => setMenu(false)}>
            <Link className="hj-nav hj-t3" to={hrefs.applications} aria-current={here === "applications" ? "page" : undefined}>
              <Icon name="route" />
              <span>My applications</span>{" "}
              {waiting === 0 ? null : (
                <span className="hj-count">
                  {waiting} <span className="hj-vh">waiting for you</span>
                </span>
              )}
            </Link>
            <Link className="hj-nav hj-t8" to={hrefs.profile} aria-current={here === "profile" ? "page" : undefined}>
              <Icon name="user-round" />
              <span>Profile</span>
            </Link>
          </nav>
          {signedIn ? (
            <nav aria-label="Account">
              <button type="button" className="hj-nav hj-t6" onClick={signOut}>
                <Icon name="log-out" />
                <span>Sign out</span>
              </button>
            </nav>
          ) : null}
        </aside>
        <div className="hj-col">
          <header className="hj-top">
            <button type="button" ref={opener} className="hj-ib hj-only-phone" aria-label="Open the menu" aria-expanded={menu} onClick={() => setMenu(true)}>
              <Icon name="menu" />
            </button>
            <Link className="hj-top-name" to={hrefs.applications} aria-label="Parikshaa Jobs">
              <Name />
            </Link>
            <span className="hj-grow" />
            {theme}
            {signedIn ? (
              <Link className="hj-av" to={hrefs.profile}>
                {who === "" ? <Icon name="user-round" /> : <span aria-hidden="true">{lettersOf(who)}</span>}
                <span className="hj-vh">{who === "" ? "Your profile" : `Your profile: ${who}`}</span>
              </Link>
            ) : here === undefined ? (
              <ButtonLink to={hrefs.applications} size="s">
                Sign in
              </ButtonLink>
            ) : null}
          </header>
          <main id="main" className="hj-main" ref={main} tabIndex={-1}>
            {children}
          </main>
          <footer className="hj-end">
            <span>Parikshaa and real employers never ask you to pay to apply or to be hired.</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
