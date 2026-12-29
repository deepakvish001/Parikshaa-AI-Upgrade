import type { CallPass } from "@parikshaa/brand/live-call";
import type { PhoneLink, RoomApi, RoomView } from "@parikshaa/brand/live-room";

/**
 * The applicant's side of their interview's call (docs/hire/lanes/L6.md): what
 * `LiveRoom` needs, over the API, for an application of the signed-in
 * candidate. The interview room's page (hire-rooms/) draws it:
 *
 *   <LiveRoom side="applicant" api={useMemo(() => applicantCall(token, applicationId), […])} />
 */

/** What the server said, in words a person can read. */
export class CallRefused extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly problems: readonly string[] = [],
  ) {
    super(message);
    this.name = "CallRefused";
  }
}

export async function ask<T>(method: "GET" | "POST" | "DELETE", url: string, token: string | null, body?: object): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers: { ...(token === null ? {} : { authorization: `Bearer ${token}` }), ...(body === undefined ? {} : { "content-type": "application/json" }) },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  } catch {
    throw new CallRefused(0, "Parikshaa could not be reached. Check your connection.");
  }
  const answer = (await response.json().catch(() => ({}))) as { message?: string; problems?: string[] };
  if (!response.ok) throw new CallRefused(response.status, answer.message ?? "That did not go through. Try again.", answer.problems ?? []);
  return answer as T;
}

export function applicantCall(token: string, applicationId: string, baseUrl = "/api"): RoomApi {
  const at = `${baseUrl}/candidate/applications/${encodeURIComponent(applicationId)}/interview/video`;
  return {
    view: () => ask<RoomView>("GET", at, token),
    pass: () => ask<CallPass>("POST", `${at}/pass`, token),
    outside: (outside) => ask<RoomView>("POST", `${at}/outside`, token, { outside }),
    answer: (agree, noticeHash) => ask<RoomView>("POST", `${at}/recording`, token, { agree, noticeHash }),
    linkPhone: () => ask<PhoneLink>("POST", `${at}/phone`, token),
    dropPhone: () => ask<RoomView>("DELETE", `${at}/phone`, token),
  };
}
