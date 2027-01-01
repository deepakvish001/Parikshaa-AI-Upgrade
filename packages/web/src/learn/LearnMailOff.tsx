import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { ScreenLink } from "./context.tsx";
import { Loading, useLearnData } from "./data.tsx";
import { PageHead } from "./page-head.tsx";

/** Where the "stop these" link of a reminder's or a notice's mail lands (`reminders?off=`): it is stopped at once, nobody signed in. */
export function MailOff() {
  const { client } = useLearnData();
  const [token] = useState(() => new URLSearchParams(window.location.search).get("off"));
  const off = useMutation({ mutationFn: (t: string) => client.turnOffReminders(t) });
  const { mutate } = off;
  useEffect(() => {
    if (token !== null) mutate(token);
  }, [token, mutate]);
  if (token !== null && !off.isSuccess && !off.isError) return <Loading shape="doc" />;
  const [title, sub] = !off.isSuccess
    ? ["This link does not work", "It may have been cut short. You can turn these mails off in Settings."]
    : off.data.what === "notices"
      ? ["You will not get these mails any more", "Turn them on again in Settings whenever you like."]
      : ["Daily reminders are off", "Turn them on again in Settings whenever you like."];
  return (
    <div className="vk-stack">
      <PageHead title={title} sub={sub} />
      <p role={off.isSuccess ? "status" : "alert"}>
        <ScreenLink to="account" className="ln-btn ln-btn-pri">
          Open Settings
        </ScreenLink>
      </p>
    </div>
  );
}
