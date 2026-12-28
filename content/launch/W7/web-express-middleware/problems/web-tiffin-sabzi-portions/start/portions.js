// server.js calls this once for each limit.
export function portions({ max, of }) {
  return (req, res, next) => {
    next();
  };
}
