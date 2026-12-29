import { useCallback, useEffect, useRef, useState } from "react";
import { DRAFTS } from "../hire/context.tsx";
import { roomError, type RoomsClient } from "./client.ts";

/**
 * The code of an interview, saved as it is typed: one save at a time and always the newest, tried again until it goes
 * through, sent at once when the page goes out of view or is left, and kept in this tab meanwhile so that a reload loses nothing.
 */

export type Saving = "saved" | "saving" | "waiting" | "refused";
const TYPED_MS = 700;
const AGAIN_MS = [2_000, 5_000, 10_000];
const KEY = `${DRAFTS}code.`;

interface Written {
  readonly code: string;
  readonly language: string;
}

const unsent = (id: string): Written | null => {
  try {
    const kept = JSON.parse(sessionStorage.getItem(KEY + id) ?? "null") as Written | null;
    return kept !== null && typeof kept.code === "string" && typeof kept.language === "string" ? kept : null;
  } catch {
    return null;
  }
};
const keep = (id: string, written: Written | null): void => {
  try {
    if (written === null) sessionStorage.removeItem(KEY + id);
    else sessionStorage.setItem(KEY + id, JSON.stringify(written));
  } catch {
    // Storage refused: it lasts as long as the page.
  }
};

export function useCodeSaving(client: Pick<RoomsClient, "saveCode">, id: string, from: Written) {
  const [written, setWritten] = useState<Written>(() => unsent(id) ?? from);
  const [saving, setSaving] = useState<Saving>("saved");
  const latest = useRef(written);
  const sent = useRef(from);
  const busy = useRef(false);
  const failures = useRef(0);
  const closed = useRef(false);
  const here = useRef(true);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // Left unsent by the page before this one.
  const found = useRef(written.code !== from.code || written.language !== from.language);
  const differs = () => latest.current.code !== sent.current.code || latest.current.language !== sent.current.language;

  const save = useCallback(async () => {
    clearTimeout(timer.current);
    if (busy.current || closed.current || !differs()) return;
    busy.current = true;
    const now = latest.current;
    setSaving("saving");
    try {
      await client.saveCode(id, now.code, now.language);
      sent.current = now;
      failures.current = 0;
    } catch (caught) {
      busy.current = false;
      if (!here.current) return;
      const failed = roomError(caught);
      if (failed.kind === "refused") {
        // The interview is over: trying again would not help.
        closed.current = true;
        return setSaving("refused");
      }
      setSaving("waiting");
      timer.current = setTimeout(() => void save(), AGAIN_MS[Math.min(failures.current++, AGAIN_MS.length - 1)]);
      return;
    }
    busy.current = false;
    if (differs()) return void save();
    keep(id, null);
    setSaving("saved");
  }, [client, id]);

  const write = useCallback(
    (part: Partial<Written>) => {
      latest.current = { ...latest.current, ...part };
      setWritten(latest.current);
      if (!differs() && !busy.current) {
        // As it was last saved: nothing is left to send.
        clearTimeout(timer.current);
        failures.current = 0;
        keep(id, null);
        return setSaving("saved");
      }
      keep(id, latest.current);
      if (closed.current) return;
      setSaving((was) => (was === "waiting" ? was : "saving"));
      if (failures.current > 0) return;
      clearTimeout(timer.current);
      timer.current = setTimeout(() => void save(), TYPED_MS);
    },
    [id, save],
  );

  useEffect(() => {
    here.current = true;
    if (found.current) void save();
    found.current = false;
    const online = () => void save();
    const leaving = () => {
      if (differs() && !closed.current) void client.saveCode(id, latest.current.code, latest.current.language).catch(() => undefined);
    };
    const hidden = () => {
      if (document.visibilityState === "hidden") void save();
    };
    window.addEventListener("online", online);
    window.addEventListener("pagehide", leaving);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      window.removeEventListener("online", online);
      window.removeEventListener("pagehide", leaving);
      document.removeEventListener("visibilitychange", hidden);
      clearTimeout(timer.current);
      here.current = false;
      leaving();
    };
  }, [client, id, save]);

  return { written, write, saving };
}
