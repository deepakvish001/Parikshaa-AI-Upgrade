/**
 * Whether a session opened from the other side is still good: the session it was first opened from is neither ended nor
 * past its time. `s` is the session's alias in the query, `$n` the parameter with the time now.
 */
export const rootAliveSql = (s: string, now: string): string => `(${s}.root_session IS NULL
  OR EXISTS (SELECT 1 FROM learner_sessions p WHERE p.token_hash = ${s}.root_session AND p.revoked_at IS NULL AND p.expires_at > ${now})
  OR EXISTS (SELECT 1 FROM candidate_sessions p WHERE p.token_hash = ${s}.root_session AND p.revoked_at IS NULL AND p.expires_at > ${now}))`;
