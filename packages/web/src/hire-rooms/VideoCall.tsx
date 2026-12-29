import { Mark } from "./icons.tsx";
import { Sign } from "./room-kit.tsx";

/**
 * The people in the room: the one place in it for video. Today it is the call's link, opened beside the room. Video of
 * our own (docs/HIRE-V2.md §10 M5, lane L6) takes this component's place, with the same props.
 */
export interface VideoCallProps {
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

export function VideoCall({ meetingUrl, interviewer }: VideoCallProps) {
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
