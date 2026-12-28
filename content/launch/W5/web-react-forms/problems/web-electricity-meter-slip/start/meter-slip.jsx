export default function MeterSlip() {
  // Your code: work the slip out from the two readings.

  return (
    <div className="meter">
      <div className="readings">
        <div className="field">
          <label htmlFor="last">Last reading</label>
          <input id="last" type="number" min="0" />
        </div>
        <div className="field">
          <label htmlFor="present">Present reading</label>
          <input id="present" type="number" min="0" />
        </div>
      </div>
      <div className="slip">
        <dl>
          <div>
            <dt>Units</dt>
            <dd id="units">–</dd>
          </div>
          <div className="amount">
            <dt>To pay</dt>
            <dd id="amount">–</dd>
          </div>
        </dl>
        <p className="note" id="note" aria-live="polite">Write both readings</p>
      </div>
    </div>
  );
}
