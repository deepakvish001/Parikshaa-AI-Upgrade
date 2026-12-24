import { Suspense, useState, type ReactNode } from "react";
import { Broken } from "../Broken.tsx";
import { lazy } from "../lazy-chunk.ts";
import { useQueryClient } from "@tanstack/react-query";
import { useLearn } from "./context.tsx";
import { knownLearner, learnKey, useLearnData } from "./data.tsx";
import { unsavedTabs } from "./ide-desk.ts";
import { D } from "./text.ts";

const LeaveDialog = lazy(() => import("./leave-dialog.tsx").then((m) => ({ default: m.LeaveDialog })));

/**
 * Signing out, asked first when the code editor holds code that is on this device alone (leave-dialog.tsx): signing out
 * takes it off the device. `dialog` is drawn by whoever has the button, outside any menu that closes.
 */
export function useSignOut(then?: () => void): { readonly leave: () => void; readonly dialog: ReactNode } {
  const { site, notify } = useLearn();
  const { client, token, signOut } = useLearnData();
  const queryClient = useQueryClient();
  /** The learner whose code is asked about. */
  const [asking, setAsking] = useState<string | null>(null);
  const out = () => void signOut().then(then);
  return {
    leave: () => {
      void (async () => {
        // A problem's own page never asks who the learner is, so it may be asked only now.
        const key = learnKey(site, "me", token);
        if (token !== null && knownLearner(queryClient, site, token) === null) await client.me().then((me) => queryClient.setQueryData(key, me)).catch(() => undefined);
        const learner = knownLearner(queryClient, site, token);
        if (learner !== null && unsavedTabs(site, learner).length > 0) setAsking(learner);
        else out();
      })();
    },
    dialog:
      asking === null ? null : (
        // Not asked, not signed out: the code on this device stays.
        <Broken
          quiet
          onLost={() => {
            setAsking(null);
            notify({ tone: "error", text: D.lostPart[0] });
          }}
        >
          <Suspense fallback={null}>
            <LeaveDialog
              learner={asking}
              onLeave={() => {
                setAsking(null);
                out();
              }}
              onClose={() => setAsking(null)}
            />
          </Suspense>
        </Broken>
      ),
  };
}
