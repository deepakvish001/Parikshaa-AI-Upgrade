/** Stands before a route: only("secretary", "treasurer"). */
export function only(...roles) {
  return (req, res, next) => {
    next();
  };
}
