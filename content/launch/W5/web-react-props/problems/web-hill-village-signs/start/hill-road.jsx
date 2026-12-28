import { useState } from "react";
import VillageSign from "./village-sign";

// Given. The button swaps the three villages; look only at the <VillageSign … /> lines.
export default function HillRoad() {
  const [upper, setUpper] = useState(false);

  return (
    <>
      <header className="top">
        <div>
          <h1>Signs on the hill road</h1>
          <p className="which">{upper ? "Upper road, from the temple gate" : "Lower road, from the bus stand"}</p>
        </div>
        <button type="button" onClick={() => setUpper(!upper)}>Other road</button>
      </header>
      {upper ? (
        <div className="road">
          <VillageSign name="Phoolchatti" height={970} distance={3} />
          <VillageSign name="Nagdhar" height={1420} distance={11} />
          <VillageSign name="Upper Silkot" height={2060} distance={26} />
        </div>
      ) : (
        <div className="road">
          <VillageSign name="Kothgaon" height={1240} distance={8} />
          <VillageSign name="Baanjdhar" height={1565} distance={14} />
          <VillageSign name="Chaurikhal" height={1890} distance={21} />
        </div>
      )}
    </>
  );
}
