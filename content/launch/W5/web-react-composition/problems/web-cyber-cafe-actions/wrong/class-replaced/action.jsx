export default function Action(props) {
  if (props.href !== undefined) return <a className="action" {...props} />;

  return <button type="button" className="action" {...props} />;
}
