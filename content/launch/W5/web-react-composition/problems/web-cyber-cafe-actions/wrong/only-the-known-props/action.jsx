export default function Action({ href, type = "button", className = "", disabled, onClick, ref, children }) {
  const classes = `action ${className}`.trim();

  if (href !== undefined) return <a ref={ref} href={href} className={classes} onClick={onClick}>{children}</a>;

  return <button ref={ref} type={type} className={classes} disabled={disabled} onClick={onClick}>{children}</button>;
}
