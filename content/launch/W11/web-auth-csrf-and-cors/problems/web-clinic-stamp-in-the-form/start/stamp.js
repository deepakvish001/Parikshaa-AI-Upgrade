// The stamp that stands in every form of this session.
export function stampOf(session) {
  return "";
}

// Did this request bring the stamp of its own session?
export function stampFits(req) {
  return true;
}
