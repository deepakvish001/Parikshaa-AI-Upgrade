export default function Action({ className = "", ...given }) {
  const classes = `action ${className}`.trim();

  if (given.href !== undefined) return <a {...given} className={classes} />;

  return <button {...given} className={classes} />;
}
