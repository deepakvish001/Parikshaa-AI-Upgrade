export default function StayTimes() {
  return (
    <div style={{ gridColumn: "1 / -1", display: "grid", gridTemplateColumns: "auto 1fr" }}>
      <dt>Check-in</dt>
      <dd>From 12 noon</dd>
      <dt>Check-out</dt>
      <dd>By 10 am</dd>
      <dt>Breakfast</dt>
      <dd>7 am to 9 am, on the roof</dd>
    </div>
  );
}
