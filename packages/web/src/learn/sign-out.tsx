import { lazy, Suspense, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useLearn } from "./context.tsx";
import { knownLearner, useLearnData } from "./data.tsx";
import { unsavedTabs } from "./ide-desk.ts";

const LeaveDialog = lazy(() => import("./leave-dialog.tsx").then((m) => ({ default: m.LeaveDialog })));

/**
 * Signing out, asked first when the code editor holds code that is on this device alone (leave-dialog.tsx): signing out
 * takes it off the device. `dialog` is drawn by whoever has the button, outside any menu that closes.
 */
export function useSignOut(then?: () => void): { readonly leave: () => void; readonly dialog: ReactNode } {
  const { site } = useLearn();
  const { signOut } = useLearnData();
  const queryClient = useQueryClient();
  /** The learner whose code is asked about. */
  const [asking, setAsking] = useState<string | null>(null);
  const out = () => void signOut().then(then);
  return {
    leave: () => {
      const learner = knownLearner(queryClient, site);
      if (learner !== null && unsavedTabs(site, learner).length > 0) setAsking(learner);
      else out();
    },
    dialog:
      asking === null ? null : (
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
      ),
  };
}
