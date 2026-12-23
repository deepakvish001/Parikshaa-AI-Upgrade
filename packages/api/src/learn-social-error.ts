/** Why the leaderboard or the discussion refused, with the status its routes answer (learn-social-routes.ts). */
const STATUS = {
  off: 403,
  not_found: 404,
  read_only: 403,
  contest_running: 403,
  plus_required: 403,
  email_not_verified: 403,
  muted: 403,
  age_locked: 403,
  own: 403,
  name_taken: 409,
  too_soon: 409,
  same_again: 409,
  thread_closed: 409,
  thread_full: 409,
  reported: 409,
  stale: 409,
  invalid: 422,
  invalid_name: 422,
  personal_details: 422,
  too_many: 429,
} as const;

export class SocialError extends Error {
  readonly status: (typeof STATUS)[keyof typeof STATUS];
  constructor(
    readonly code: keyof typeof STATUS,
    message: string,
  ) {
    super(message);
    this.name = "SocialError";
    this.status = STATUS[code];
  }
}

/** Runs a route's work, and answers what it refuses with its own status and words; any other error is the server's. */
export async function socialRefusals<T>(reply: { code(status: number): { send(body: { error: string; message: string }): unknown } }, work: () => Promise<T>): Promise<T | null> {
  try {
    return await work();
  } catch (error) {
    if (!(error instanceof SocialError)) throw error;
    await reply.code(error.status).send({ error: error.code, message: error.message });
    return null;
  }
}
