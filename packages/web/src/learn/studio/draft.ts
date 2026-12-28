import { useCallback, useEffect, useRef, useState } from "react";
import { decodeWebFiles, encodeWebFiles, startFiles, webFilesProblems, type WebFiles, type WebRuns, type WebSetup } from "@parikshaa/core/web";
import type { WebDraft } from "../../practice/client.ts";

/**
 * A web problem's files as the learner left them: on this device at every change, and in their account a few seconds
 * after the last one and when the page is left. On opening, whichever was saved later is shown.
 */
export const webDraftKey = (site: string, slug: string): string => `parikshaa.practice.${site}.web.${slug}`;
export const SYNC_MS = 3000;

export interface DeviceDraft {
  readonly files: WebFiles;
  /** When it was last changed here, or saved to the account if that was later (its clock). */
  readonly at: number;
  /** Changes the account has not got. */
  readonly ahead: boolean;
}

/** `runs`: how the project runs, which says what files it may have. */
export function readDevice(key: string, runs?: WebRuns): DeviceDraft | null {
  try {
    const kept = JSON.parse(localStorage.getItem(key) ?? "null") as { source?: unknown; at?: unknown; ahead?: unknown } | null;
    const files = typeof kept?.source === "string" ? decodeWebFiles(kept.source, runs) : null;
    return files === null || typeof kept?.at !== "number" ? null : { files, at: kept.at, ahead: kept.ahead !== false };
  } catch {
    return null;
  }
}
export function writeDevice(key: string, draft: DeviceDraft | null): void {
  try {
    if (draft === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify({ source: encodeWebFiles(draft.files), at: draft.at, ahead: draft.ahead }));
  } catch {
    // A private window: the files last this page, and the account's copy.
  }
}

/** The account's files when they are the ones to open: saved later than this device's last change. */
export function newerFromAccount(device: DeviceDraft | null, account: WebDraft, runs?: WebRuns): WebFiles | null {
  if (account.source === null || account.updatedAt === null) return null;
  const files = decodeWebFiles(account.source, runs);
  if (files === null) return null;
  return device === null || Date.parse(account.updatedAt) > device.at ? files : null;
}

/** The problem's read-only files as the problem has them now, whatever a draft kept. */
export const withOwnFiles = (setup: WebSetup, files: WebFiles): WebFiles => {
  const own = Object.fromEntries(setup.files.filter((f) => f.readOnly === true || (f.path === setup.entry && files[f.path] === undefined)).map((f) => [f.path, f.content]));
  // The problem's own order first, then what the learner added.
  const all: Record<string, string> = { ...files, ...own };
  const order = [...setup.files.map((f) => f.path).filter((p) => Object.hasOwn(all, p)), ...Object.keys(files).filter((p) => !setup.files.some((f) => f.path === p))];
  return Object.fromEntries(order.map((p) => [p, all[p]!]));
};

export type Saved = "none" | "saving" | "device" | "account";

export interface WebDraftCalls {
  load(): Promise<WebDraft>;
  save(source: string, leaving?: boolean): Promise<{ readonly updatedAt: string }>;
}

/** `calls`: null when signed out (or in a stage test, whose drafts are the attempt's own): this device only. */
export function useWebFiles(key: string, setup: WebSetup, calls: WebDraftCalls | null, onAccount: () => void) {
  const { runs } = setup;
  const [files, setFiles] = useState<WebFiles>(() => withOwnFiles(setup, readDevice(key, runs)?.files ?? startFiles(setup)));
  const [saved, setSaved] = useState<Saved>(() => (readDevice(key, runs) === null ? "none" : readDevice(key, runs)!.ahead ? "device" : "account"));
  const now = useRef({ files, calls, onAccount });
  now.current = { files, calls, onAccount };
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  /** Whether the learner has changed something since the page opened: the account's copy never replaces that. */
  const touched = useRef(false);

  const sync = useCallback(
    async (leaving = false) => {
      clearTimeout(timer.current);
      const { calls: to } = now.current;
      const kept = readDevice(key, runs);
      if (to === null || kept === null || !kept.ahead || webFilesProblems(kept.files, runs).length > 0) return;
      setSaved("saving");
      try {
        const { updatedAt } = await to.save(encodeWebFiles(kept.files), leaving);
        const after = readDevice(key, runs);
        // Changed while it was on its way: still ahead, and saved again by its own timer.
        if (after !== null && after.at === kept.at) writeDevice(key, { ...after, at: Math.max(after.at, Date.parse(updatedAt) || 0), ahead: false });
        setSaved(after !== null && after.at === kept.at ? "account" : "device");
      } catch {
        // Offline, or the account's side is away: it stays on this device, and the next change tries again.
        setSaved("device");
      }
    },
    [key, runs],
  );

  const change = useCallback(
    (next: WebFiles) => {
      touched.current = true;
      now.current = { ...now.current, files: next };
      setFiles(next);
      writeDevice(key, { files: next, at: Date.now(), ahead: true });
      setSaved("device");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => void sync(), SYNC_MS);
    },
    [key, sync],
  );

  const signedIn = calls !== null;
  useEffect(() => {
    if (!signedIn) return;
    let gone = false;
    now.current.calls!.load().then(
      (account) => {
        if (gone || touched.current) return;
        const device = readDevice(key, runs);
        const newer = newerFromAccount(device, account, runs);
        if (newer !== null) {
          const same = encodeWebFiles(withOwnFiles(setup, newer)) === encodeWebFiles(now.current.files);
          writeDevice(key, { files: newer, at: Date.parse(account.updatedAt!), ahead: false });
          setFiles(withOwnFiles(setup, newer));
          setSaved("account");
          if (!same && device !== null) now.current.onAccount();
        } else if (device?.ahead === true) void sync();
      },
      () => undefined,
    );
    return () => {
      gone = true;
    };
  }, [key, runs, setup, signedIn, sync]);

  useEffect(() => {
    const leave = () => {
      if (document.visibilityState === "hidden") void sync(true);
    };
    document.addEventListener("visibilitychange", leave);
    return () => {
      document.removeEventListener("visibilitychange", leave);
      void sync(true);
    };
  }, [sync]);

  return { files, change, saved } as const;
}
