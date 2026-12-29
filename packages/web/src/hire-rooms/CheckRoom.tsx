import { useEffect, useRef, useState } from "react";
import type { Camera } from "../camera.ts";
import { Button } from "../hire/kit.tsx";
import { hrefs } from "../hire/routes.ts";
import { currentShare } from "../screen.ts";
import { CameraStep, ScreenStep } from "./devices.tsx";
import { Frame, Points, useOnline } from "./room-kit.tsx";
import { Stepper } from "./RoomSteps.tsx";

/** Trying the computer before the day (docs/HIRE-V2.md §10 P12, "Check my computer"): what a test may ask for, one at a time. Nothing is sent or kept. */
export default function CheckRoom({ leave }: { readonly leave: () => void }) {
  const [at, setAt] = useState(0);
  const [camera, setCamera] = useState<Camera | null>(null);
  const [mic, setMic] = useState(false);
  const [shared, setShared] = useState(false);
  const online = useOnline();
  const held = useRef(camera);
  held.current = camera;
  useEffect(
    () => () => {
      held.current?.stop();
      currentShare()?.stop();
    },
    [],
  );
  const steps = [
    { key: "camera", icon: "camera", title: "Camera and mic", sub: "They see your face and hear how loud it is", ready: camera !== null && mic },
    { key: "screen", icon: "monitor-up", title: "Whole screen", sub: "Some tests ask you to share it", ready: shared },
    { key: "done", icon: "list-checks", title: "On the day", sub: "What to have ready", ready: false },
  ] as const;
  // A thing that does not work today is no reason to hide the rest: every step can be passed over here.
  const last = at === steps.length - 1;
  return (
    <Frame back={hrefs.applications} title="Check my computer" sub="Nothing here is sent or kept" layout="steps">
      <Stepper
        steps={steps}
        at={at}
        onAt={setAt}
        foot={
          <>
            {at === 0 ? null : <Button onClick={() => setAt(at - 1)}>Back</Button>}
            <span className="hj-grow" />
            {last ? (
              <Button look="primary" onClick={leave}>
                Done
              </Button>
            ) : (
              <Button look={steps[at]!.ready ? "primary" : "plain"} onClick={() => setAt(at + 1)}>
                {steps[at]!.ready ? "Next" : "Go on without it"}
              </Button>
            )}
          </>
        }
      >
        {at === 0 ? (
          <CameraStep wantsCamera wantsMic camera={camera} onCamera={setCamera} mic={mic} onMic={setMic} />
        ) : at === 1 ? (
          <ScreenStep shared={shared} onShared={setShared} about="Nobody sees it here." />
        ) : (
          <div className="hr-say">
            <h2>{camera !== null && mic && shared && online ? "Your computer is ready" : "Before the day"}</h2>
            {camera !== null && mic && shared ? null : <p className="hj-sub">{[...(camera !== null && mic ? [] : ["The camera and mic"]), ...(shared ? [] : ["Sharing the screen"])].join(" and ")} did not work, or you passed over it. Try it again, or use another computer.</p>}
            <Points
              items={[
                ["laptop", "This computer, plugged in, with Chrome or Edge"],
                ["id-card", "One photo ID"],
                ["user-round", "A quiet room where you are alone"],
                ["wifi-off", online ? "Internet that holds. If it drops, you come back to where you were" : "You are not connected right now"],
              ]}
            />
          </div>
        )}
      </Stepper>
    </Frame>
  );
}
