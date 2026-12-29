import { useEffect, useState } from "react";
import { ApiError } from "../api.ts";
import type { ContestClient, EyeLink, EyeState } from "./client.ts";

/**
 * Pairing a phone from the laptop (docs/learn/CONTEST.md §6.6), apart from how it looks: the code, whether the phone
 * that claimed it is the candidate's, and changing it. For a contest's lobby (Lobby.tsx) and a job's test (strict/).
 */

/** What went wrong, for the page to say: no code could be made, no phone was there to confirm, or it did not go. */
export type EyeProblem = "no_code" | "nobody" | "unsent";

export interface EyePairing {
  readonly link: EyeLink | null;
  readonly state: EyeState | null;
  /** The code is on show: hidden until asked for, so that a neighbour cannot scan it. */
  readonly shown: boolean;
  setShown(next: (was: boolean) => boolean): void;
  readonly problem: EyeProblem | null;
  readonly busy: boolean;
  newLink(): Promise<void>;
  confirm(yes: boolean): Promise<void>;
  change(): Promise<void>;
}

const codeOf = (error: unknown): string | null => (error instanceof ApiError ? error.code : null);

export function useEyePairing(client: Pick<ContestClient, "eye" | "eyeLink" | "confirmEye" | "dropEye">): EyePairing {
  const [link, setLink] = useState<EyeLink | null>(null);
  const [state, setState] = useState<EyeState | null>(null);
  const [shown, setShown] = useState(false);
  const [problem, setProblem] = useState<EyeProblem | null>(null);
  const [busy, setBusy] = useState(false);

  const newLink = async () => {
    setBusy(true);
    setProblem(null);
    setShown(false);
    try {
      setLink(await client.eyeLink());
      setState(await client.eye());
    } catch (error) {
      // A phone already linked (claimed, paired or lost): its state shows; the learner confirms it or changes phone.
      if (codeOf(error) === "eye_in_use") setState(await client.eye().catch(() => null));
      else setProblem("no_code");
    }
    setBusy(false);
  };

  useEffect(() => {
    let stopped = false;
    void client.eye().then(
      (s) => {
        if (stopped) return;
        setState(s);
        // No code in hand (a code is only shown when it is made: a reload loses it): make one, unless a phone is
        // there, or was (lost: it may come back, or the learner changes it below).
        if (s.state === "none" || s.state === "expired" || s.state === "revoked" || s.state === "waiting") void newLink();
      },
      () => !stopped && void newLink(),
    );
    const timer = setInterval(() => {
      void client.eye().then((s) => !stopped && setState(s), () => undefined);
    }, 3000);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
    // Once: the timer keeps the state fresh.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client]);

  const confirm = async (yes: boolean) => {
    setBusy(true);
    try {
      const next = await client.confirmEye(yes);
      setState(next);
      if (!yes) await newLink();
    } catch (error) {
      if (codeOf(error) === "no_phone_waiting") {
        setProblem("nobody");
        setState(await client.eye().catch(() => null));
      } else setProblem("unsent");
    }
    setBusy(false);
  };
  const change = async () => {
    setBusy(true);
    try {
      await client.dropEye();
    } catch {
      // A new code replaces it either way.
    }
    setBusy(false);
    await newLink();
  };

  return { link, state, shown, setShown, problem, busy, newLink, confirm, change };
}
