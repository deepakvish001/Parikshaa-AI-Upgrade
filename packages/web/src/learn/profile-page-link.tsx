import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import type { PracticeClient } from "../practice/client.ts";

/**
 * A profile's own page, `/u/<username>` (api learn-profile-page.ts), asked for at its older addresses in Learn and on the
 * older pages. `undefined` while asking; null when there is none to go to, and then the older page shows as before.
 */
export function useProfilePath(client: PracticeClient, site: string, username: string, enabled = true): string | null | undefined {
  const asked = useQuery({
    queryKey: ["practice", site, "space", "profile-page", username],
    queryFn: () => client.request<{ readonly to: string | null }>(`/space/profile-page/${encodeURIComponent(username)}`),
    retry: false,
    enabled,
  });
  if (!enabled || asked.isError) return null;
  // Only ever a page of ours: anything else is no page.
  return asked.data === undefined ? undefined : asked.data.to !== null && /^\/u\/[a-z0-9_-]+$/.test(asked.data.to) ? asked.data.to : null;
}

/** Goes there, in place of the address asked for; the link is for a browser that did not. */
export function ToProfilePage({ to }: { readonly to: string }) {
  useEffect(() => window.location.replace(to), [to]);
  return (
    <p role="status">
      This profile has a page of its own: <a href={to}>{`${window.location.host}${to}`}</a>
    </p>
  );
}
