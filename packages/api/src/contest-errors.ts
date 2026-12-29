/**
 * A proctored contest's refusals (docs/learn/CONTEST.md §5.2; lane C0b): the code a page reads, the status it comes
 * with, and what the page needs alongside (a device in use: since when, and whether on the same network). The
 * contest's services throw {@link ContestError}; server.ts answers with it as it is, so each lane says its own
 * refusals without a change to the server's error handler.
 *
 * Some codes come with more than one status by where they are met: privacy_notice_missing is 409 on scheduling (a
 * setting to fix) and 403 on entering (nothing the learner can do).
 */
export type ContestRefusalStatus = 400 | 403 | 404 | 409 | 410 | 413 | 422 | 423 | 429 | 503;

export class ContestError extends Error {
  constructor(
    readonly status: ContestRefusalStatus,
    /** Stable, for the page: not_registered, lobby_closed, device_in_use, judging, pairs_pending… */
    readonly code: string,
    message: string,
    /** Sent beside `error` and `message`: what the page needs to act (`since`, `missing`, `notice`…). Never a secret. */
    readonly detail: Readonly<Record<string, unknown>> = {},
  ) {
    super(message);
    this.name = "ContestError";
  }
}

/**
 * The statuses of an exam attempt's own errors (service.ts AttemptError, thrown by ExamService, lane C1a) when a
 * contest's rule raised them (§5.2, §5.4, §5.7): before the start every route that takes a question id answers the same
 * 403, a pause 423, the exam's own code routes on a contest attempt 409, and an attempt whose judge time is spent 429.
 * Any other code keeps the status server.ts gives it.
 */
export const CONTEST_ATTEMPT_STATUS: Readonly<Record<string, 403 | 409 | 423 | 429>> = {
  contest_not_started: 403,
  contest_paused: 423,
  use_contest_route: 409,
  use_contest_entry: 409,
  use_hire_portal: 409,
  managed_by_contest: 409,
  not_for_contests: 409,
  judging: 409,
  judge_budget_spent: 429,
};
