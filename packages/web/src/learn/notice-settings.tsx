import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import type { NoticeKind } from "@parikshaa/core/browser";
import { currentPush, pushSupported, startPush } from "../practice/push.ts";
import { Switch } from "./account-parts.tsx";
import { useLearnData } from "./data.tsx";

/**
 * What the learner is told of when they are away (migration 0112): one switch for each kind the site tells of, and this
 * browser's notifications, which the daily reminder uses too. Under Account, Preferences, Reminders.
 */
const KIND: Readonly<Record<NoticeKind, readonly [label: string, hint: string]>> = {
  help: ["Our answers to your reports", "An email when we reply, or its status changes."],
  replies: ["Replies in discussions", "An email when someone replies in a discussion you wrote in."],
  decisions: ["Decisions on what you posted", "An email when a post is hidden or shown again, or a write-up is decided."],
  editorials: ["Contest editorials", "An email when the problems of a contest you took are out."],
};

export interface Choice {
  readonly kind: NoticeKind;
  readonly on: boolean;
}

export function NoticeSwitches({ choices, disabled, onChange }: { readonly choices: readonly Choice[]; readonly disabled: boolean; readonly onChange: (next: Choice) => void }) {
  return choices.map(({ kind, on }) => <Switch key={kind} label={KIND[kind][0]} hint={KIND[kind][1]} checked={on} disabled={disabled && !on} onChange={(next) => onChange({ kind, on: next })} />);
}

/** Notifications in this browser: asked for only when turned on here. Nothing in a browser that has none. */
export function PushSwitch({ onChange }: { readonly onChange: () => void }) {
  const { client } = useLearnData();
  const [on, setOn] = useState<boolean | null>(null);
  const [refused, setRefused] = useState(false);
  useEffect(() => {
    let here = true;
    if (pushSupported()) {
      currentPush()
        .then((sub) => here && setOn(sub !== null))
        .catch(() => undefined);
    }
    return () => {
      here = false;
    };
  }, []);
  const turn = useMutation({
    mutationFn: async (want: boolean) => {
      if (want) {
        const key = await client.pushKey();
        const sub = key === null ? null : await startPush(key);
        if (sub !== null) await client.subscribePush(sub);
        return sub !== null;
      }
      const sub = await currentPush();
      if (sub !== null) {
        await client.unsubscribePush(sub.endpoint);
        await sub.unsubscribe();
      }
      return false;
    },
    onSuccess: (now, want) => {
      setOn(now);
      setRefused(want && !now);
      onChange();
    },
  });
  if (on === null) return null;
  return (
    <>
      <Switch label="Notifications in this browser" hint="What is on here, as a notification on this phone or computer too." checked={turn.isPending ? turn.variables : on} disabled={turn.isPending} onChange={(want) => turn.mutate(want)} />
      {refused || turn.isError ? (
        <p className="ln-notice ln-notice-error" role="alert">
          {refused ? "This browser did not allow notifications. You can allow them in its settings for this site." : "That did not go through. Try again."}
        </p>
      ) : null}
    </>
  );
}
