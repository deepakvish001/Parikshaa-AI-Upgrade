export default function Action({ className = "", ...given }) {
  const classes = `action ${className}`.trim();

  if (given.href !== undefined) return <a {...given} className={classes} />;

  // What stands later wins: a `type` from the page replaces this one.
  return <button type="button" {...given} className={classes} />;
}
