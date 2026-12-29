import { useEffect, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@parikshaa/brand/ui";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import { operatorHire, type FoundCandidate } from "./api.ts";
import { Ask, day, Head, MIN_WHY, None, plural, Trouble } from "./kit.tsx";

/** One candidate who asked for help, by their whole address and for a reason (B42): counts alone, never a name or a company. */

interface Found {
  readonly email: string;
  readonly reason: string;
  /** Null: nobody has that address. */
  readonly who: FoundCandidate | null;
}

export function FindCandidate({ client }: { client: ConsoleClient }) {
  const api = operatorHire(client);
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [found, setFound] = useState<Found | null>(null);
  const [erasing, setErasing] = useState(false);
  const result = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (found?.who != null) result.current?.focus();
  }, [found]);

  const look = useMutation({
    mutationFn: async (): Promise<Found> => {
      const asked = { email: email.trim(), reason: reason.trim() };
      try {
        return { ...asked, who: await api.lookUp(asked.email, asked.reason) };
      } catch (error) {
        // A bare "not found" is what a network these pages are closed to is told: that is no word on the address.
        if (error instanceof ConsoleError && error.code === "nobody") return { ...asked, who: null };
        throw error;
      }
    },
    onMutate: () => {
      setFound(null);
      signOut.reset();
      erase.reset();
    },
    onSuccess: setFound,
  });
  const signOut = useMutation({
    mutationFn: (f: Found) => api.signOut(f.email, f.reason),
    onSuccess: ({ sessions }, f) => {
      toast(sessions === 0 ? "They were not signed in anywhere" : `Signed out of ${plural(sessions, "place")}`, "success");
      setFound(f.who === null ? f : { ...f, who: { ...f.who, sessions: 0 } });
    },
  });
  const erase = useMutation({
    mutationFn: (f: Found) => api.erase(f.email, f.reason),
    onSuccess: () => {
      setErasing(false);
      setFound(null);
      setEmail("");
      setReason("");
      toast("Erased. They are told by mail.", "success");
    },
  });

  return (
    <>
      <Head title="Find a candidate" sub="Opens one person. Every search is written down with your reason." />
      <form
        className="oh-box"
        aria-label="Find a candidate"
        onSubmit={(e) => {
          e.preventDefault();
          look.mutate();
        }}
      >
        <div className="oh-bb">
          <div className="oh-g2">
            <div className="oh-f">
              <label htmlFor="oh-email">Their email, in full</label>
              <input id="oh-email" type="email" required maxLength={320} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="off" />
            </div>
            <div className="oh-f">
              <label htmlFor="oh-why">Why you need to look</label>
              <input id="oh-why" required minLength={MIN_WHY} maxLength={500} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Such as: asked us to delete the account" autoComplete="off" />
            </div>
          </div>
          <Trouble error={look.error} />
        </div>
        <div className="oh-ft">
          <button type="submit" disabled={look.isPending || email.trim() === "" || reason.trim().length < MIN_WHY}>
            Look up
          </button>
        </div>
      </form>
      <div role="status">{found !== null && found.who === null ? <None>Nobody has an account with that address.</None> : null}</div>
      {found === null || found.who === null ? null : (
        <>
          <section className="oh-box oh-chh" aria-label="The candidate">
            <div className="oh-grow">
              <h2 ref={result} tabIndex={-1}>
                {found.email}
              </h2>
              <p>
                {plural(found.who.applications, "application")} at {plural(found.who.companies, "company", "companies")}. Joined {day(found.who.since)}, last here {day(found.who.lastSeenAt)}.{" "}
                {found.who.sessions === 0 ? "Not signed in anywhere." : `Signed in at ${plural(found.who.sessions, "place")}.`}
              </p>
            </div>
            <button type="button" className="secondary oh-s" disabled={signOut.isPending || found.who.sessions === 0} onClick={() => signOut.mutate(found)}>
              Sign out everywhere
            </button>
            <button type="button" className="oh-dng oh-s" onClick={() => setErasing(true)}>
              Erase
            </button>
            <Trouble error={signOut.error} />
          </section>
          <p className="oh-mut">Names, resumes, tests and scores stay with each company. You do not see them here.</p>
          {erasing ? (
            <Ask
              title={`Erase ${found.email}?`}
              word={{ label: "Type their email to go on", is: found.email }}
              go="Erase"
              pending={erase.isPending}
              error={erase.error}
              onGo={() => erase.mutate(found)}
              onClose={() => {
                setErasing(false);
                erase.reset();
              }}
            >
              <p>The profile, resume and applications go, at every company. This cannot be undone. They are told by mail.</p>
            </Ask>
          ) : null}
        </>
      )}
    </>
  );
}
