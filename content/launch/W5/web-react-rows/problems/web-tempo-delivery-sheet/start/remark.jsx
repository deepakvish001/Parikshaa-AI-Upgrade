// A field in which the driver types. What is typed lives in the field itself.
export default function Remark({ shop }) {
  return <input className="remark" type="text" aria-label={`Remark for ${shop}`} />;
}
