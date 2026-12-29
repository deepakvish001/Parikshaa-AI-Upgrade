import { useMemo } from "react";
import { LiveRoom } from "@parikshaa/brand/live-room";
import "@parikshaa/brand/live-room.css";
import { useToken } from "../hire/session.ts";
import { applicantCall } from "../live-video/applicant.ts";
import type { CallProps } from "./CallLink.tsx";

/**
 * The people in the room: lane L6's call (brand/live-room.tsx) in the one place kept for video. It shows the pictures, the
 * question about recording and the phone, and by itself the call's own link where this server has no room of its own.
 */
export default function VideoCall({ applicationId }: CallProps) {
  const token = useToken() ?? "";
  const api = useMemo(() => applicantCall(token, applicationId), [token, applicationId]);
  return (
    <section className="hj-box hr-call">
      <h2>Video call</h2>
      <LiveRoom side="applicant" api={api} />
    </section>
  );
}
