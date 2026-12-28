export default function PackageGroup({ label, value, onChange, children }) {
  return (
    <div className="group">
      <h2>{label}</h2>
      {children}
    </div>
  );
}
