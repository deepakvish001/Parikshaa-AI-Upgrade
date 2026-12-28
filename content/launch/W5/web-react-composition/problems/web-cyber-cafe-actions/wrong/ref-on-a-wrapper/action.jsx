export default function Action({ className = "", ref, ...given }) {
  const classes = `action ${className}`.trim();

  return (
    <span ref={ref}>
      {given.href !== undefined
        ? <a {...given} className={classes} />
        : <button type="button" {...given} className={classes} />}
    </span>
  );
}
