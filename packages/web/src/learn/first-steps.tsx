import { useEffect, useId, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Check } from "lucide-react";
import { useMyProfile } from "./api-space.ts";
import { Bar, Box } from "./box.tsx";
import { ScreenLink } from "./context.tsx";
import { useHome, useLearnData, useMe, useSettings } from "./data.tsx";
import { keepStepsDone, putStepsAway } from "./first-kept.ts";
import { screenOn } from "./screen-on.ts";
import "./first-steps.css";

/**
 * What a learner has left to set up, at the top of Today until it is done (owner, 1 Jan 2027: "profile na complete ho to
 * complete karne ko bole"; feature `firstSteps`): the email confirmed, a prep made, and the profile's own words. Each
 * asks for its screen to be on. Nothing while it loads or when a read fails: Today is whole without it.
 */
export function FirstSteps() {
  const { site, client } = useLearnData();
  const config = useSettings();
  const id = useId();
  const me = useMe().data;
  const home = useHome().data;
  const profiles = screenOn(config, "profile");
  const profile = useMyProfile(profiles).data;
  const [away, setAway] = useState(false);
  const resend = useMutation({ mutationFn: () => client.resendVerification() });
  const ready = me !== undefined && me !== null && home !== undefined && (!profiles || profile !== undefined);
  const body = profile?.body;
  const steps = !ready
    ? []
    : [
        { id: "email", done: me.emailVerified, title: "Confirm your email", why: `So you can get back in if you forget your password. We sent a link to ${me.email}.`, to: null, act: "Send it again" },
        ...(screenOn(config, "plan") ? [{ id: "plan", done: home.plan !== null, title: "Make your prep", why: "Your goal and your date, laid out day by day.", to: "plan", act: "Make it" }] : []),
        ...(body === undefined
          ? []
          : [
              { id: "about", done: body.headline !== "", title: "Say who you are", why: "One line: your year, your branch, what you are looking for.", to: "profile?edit=about", act: "Write it" },
              { id: "education", done: body.education.length > 0, title: "Add your college", why: "Where you study, or did.", to: "profile?edit=education", act: "Add it" },
              { id: "skills", done: body.skills.length > 0, title: "Add your skills", why: "The languages and tools you know.", to: "profile?edit=skills", act: "Add them" },
            ]),
      ];
  const done = steps.filter((s) => s.done).length;
  const all = ready && done === steps.length;
  useEffect(() => {
    if (all) keepStepsDone(site);
  }, [all, site]);
  if (!ready || all || away) return null;
  return (
    <Box
      id={id}
      title="Finish setting up"
      sub={`${done} of ${steps.length} done`}
      flush
      side={
        <button
          type="button"
          className="ln-btn ln-btn-sm ln-btn-ghost"
          onClick={() => {
            putStepsAway(site);
            setAway(true);
          }}
        >
          Not now
        </button>
      }
    >
      <div className="fs-bar">
        <Bar done={done} of={steps.length} />
      </div>
      <ul className="fs-steps">
        {steps.map((s) => (
          <li key={s.id} className={s.done ? "fs-done" : undefined}>
            <span className="fs-mark" aria-hidden="true">
              {s.done ? <Check /> : null}
            </span>
            <span className="ln-grow">
              <b>{s.title}</b>
              {s.done ? <span className="ln-sr">, done</span> : <span className="ln-faint">{s.why}</span>}
            </span>
            {s.done ? null : s.to !== null ? (
              <ScreenLink to={s.to} className="ln-btn ln-btn-sm" label={`${s.act}: ${s.title}`}>
                {s.act}
              </ScreenLink>
            ) : resend.isSuccess ? (
              <span role="status">Sent. Look in spam too.</span>
            ) : (
              <button type="button" className="ln-btn ln-btn-sm" disabled={resend.isPending} onClick={() => resend.mutate()}>
                {resend.isError ? "Try again" : s.act}
              </button>
            )}
          </li>
        ))}
      </ul>
    </Box>
  );
}
