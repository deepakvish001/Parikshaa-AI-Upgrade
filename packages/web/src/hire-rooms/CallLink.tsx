import { Mark } from "./icons.tsx";
import { Sign } from "./room-kit.tsx";

/**
 * The way to the call by its link alone: what stands in the place of the room's own video (VideoCall.tsx) when that part of
 * the site does not come, so that nobody misses their interview for it.
 */
export interface CallProps {
  readonly applicationId: string;
  /** The video call's address, as the company gave it or as one was made. */
  readonly meetingUrl: string;
  readonly interviewer: string;
}

/** The address, if it is one a browser may be sent to. */
export function callAddress(url: string): { readonly href: string; readonly host: string } | null {
  try {
    const u = new URL(url);
    return u.protocol === "https:" ? { href: u.href, host: u.host } : null;
  } catch {
    return null;
  }
}

export function CallLink({ meetingUrl, interviewer }: CallProps) {
  const call = callAddress(meetingUrl);
  return (
    <section className="hj-box hr-call" aria-label="Video call">
      <Sign icon="video" />
      <h2>{interviewer} meets you on a video call</h2>
      {call === null ? (
        <p className="hj-mut">The call has no link yet. Write to the company if it is not here when your interview begins.</p>
      ) : (
        <>
          <p className="hj-mut">It opens in a new tab, at {call.host}. Keep this page open too: your code is here.</p>
          <a className="hj-btn hj-btn-primary" href={call.href} target="_blank" rel="noopener noreferrer">
            <Mark name="external-link" />
            Join the call
          </a>
        </>
      )}
    </section>
  );
}
