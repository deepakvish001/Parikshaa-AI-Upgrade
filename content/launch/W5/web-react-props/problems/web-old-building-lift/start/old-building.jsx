import { useState } from "react";
import CallButton from "./call-button";

// Given. It knows where the lift is; look at what each <CallButton … /> gets.
export default function OldBuilding() {
  const [at, setAt] = useState(2);

  function sendLift(floor) {
    setAt(floor);
  }

  return (
    <>
      <header>
        <h1>Rose Mansion, 1931</h1>
        <p id="where" role="status">{`The lift is at floor ${at}`}</p>
      </header>
      <div className="building" style={{ "--at": at }}>
        <div className="shaft" aria-hidden="true"><div className="cage"></div></div>
        <div className="storey">
          <p>Water tank and pigeons</p>
          <CallButton floor={4} isHere={at === 4} onCall={sendLift} />
        </div>
        <div className="storey">
          <p>D'Souza family</p>
          <CallButton floor={3} isHere={at === 3} onCall={sendLift} />
        </div>
        <div className="storey">
          <p>Nasreen, tailor</p>
          <CallButton floor={2} isHere={at === 2} onCall={sendLift} />
        </div>
        <div className="storey">
          <p>Dr Iyer, dentist</p>
          <CallButton floor={1} isHere={at === 1} onCall={sendLift} />
        </div>
        <div className="storey">
          <p>Gate and letter boxes</p>
          <CallButton floor={0} isHere={at === 0} onCall={sendLift} />
        </div>
      </div>
    </>
  );
}
