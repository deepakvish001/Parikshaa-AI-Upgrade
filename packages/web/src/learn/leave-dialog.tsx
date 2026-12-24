import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog } from "@parikshaa/brand/ui";
import { ApiError } from "../api.ts";
import { useTools } from "./api-tools.ts";
import { useLearn } from "./context.tsx";
import { learnKey, useOnline, useSettings } from "./data.tsx";
import { deskKey, unsavedTabs } from "./ide-desk.ts";
import { keep, kept, type Tab } from "./ide-tabs.ts";
import { screenOn } from "./screen-on.ts";

export const LEAVE = {
  title: "Save your code before you sign out?",
  body: "Signing out takes the code editor's tabs off this device. These are not saved to your account:",
  save: "Save and sign out",
  saving: "Saving…",
  discard: "Sign out without saving",
  cancel: "Cancel",
  failed: "Not everything was saved. What is left is still here; try again.",
  offline: "You are offline, so nothing can be saved now.",
} as const;

/** Unsaved code in the editor (LearnIde.tsx) and the learner is signing out: save it to the account, drop it, or stay. */
export function LeaveDialog({ learner, onLeave, onClose }: { readonly learner: string; readonly onLeave: () => void; readonly onClose: () => void }) {
  const { site } = useLearn();
  const tools = useTools();
  const online = useOnline();
  const queryClient = useQueryClient();
  const canSave = screenOn(useSettings(), "saved-code");
  const key = deskKey(site, learner);
  const read = (): readonly Tab[] => {
    const ids = unsavedTabs(site, learner);
    return (kept(key)?.tabs ?? []).filter((t) => ids.includes(t.id));
  };
  const [tabs, setTabs] = useState(read);
  const save = useMutation({
    mutationFn: async () => {
      for (const t of read()) {
        const fields = { folderId: t.file?.folderId ?? null, title: t.name, language: t.language, source: t.source, input: t.input };
        let saved;
        try {
          saved = t.file === null ? await tools.addFile(t.id, fields) : await tools.changeFile(t.file.id, t.file.version, fields);
        } catch (error) {
          // Saved elsewhere or deleted since: what is here goes to a file of its own.
          if (t.file === null || !(error instanceof ApiError && (error.code === "stale" || error.status === 404))) throw error;
          saved = await tools.addFile(crypto.randomUUID(), { ...fields, folderId: null });
        }
        // Each one as it is saved, so trying again does not save it twice.
        const desk = kept(key);
        if (desk !== null) keep(key, { ...desk, tabs: desk.tabs.map((x) => (x.id === t.id ? { ...x, file: { id: saved.id, version: saved.version, folderId: saved.folderId, source: t.source } } : x)) });
      }
      await queryClient.invalidateQueries({ queryKey: learnKey(site, "saved-code") });
    },
    onSuccess: onLeave,
    onError: () => setTabs(read()),
  });
  const why = save.error instanceof ApiError && save.error.code === "limit_reached" && typeof save.error.detail["message"] === "string" ? save.error.detail["message"] : LEAVE.failed;
  return (
    <Dialog label={LEAVE.title} onClose={onClose} dismissable={!save.isPending}>
      <h2 className="ln-h3">{LEAVE.title}</h2>
      <p>{LEAVE.body}</p>
      <ul data-content="">
        {tabs.map((t) => (
          <li key={t.id}>{t.name}</li>
        ))}
      </ul>
      {save.isError ? (
        <p className="ln-notice ln-notice-error" role="alert">
          {why}
        </p>
      ) : null}
      {canSave && !online ? <p className="ln-faint">{LEAVE.offline}</p> : null}
      <div className="ln-leave-acts">
        <button type="button" className="ln-btn" disabled={save.isPending} onClick={onClose}>
          {LEAVE.cancel}
        </button>
        <button type="button" className="ln-btn" disabled={save.isPending} onClick={onLeave}>
          {LEAVE.discard}
        </button>
        {canSave ? (
          <button type="button" className="ln-btn ln-btn-pri" disabled={!online || save.isPending} onClick={() => save.mutate()}>
            {save.isPending ? LEAVE.saving : LEAVE.save}
          </button>
        ) : null}
      </div>
    </Dialog>
  );
}
