import { useKiosk } from "./kiosk";

export default function Switches() {
  const { say } = useKiosk();
  return (
    <div className="switches">
      <div className="languages" role="group" aria-label={say("language")}>
        <button type="button" aria-pressed="true">English</button>
        <button type="button" aria-pressed="false">Hinglish</button>
      </div>
      <label className="night">
        <input type="checkbox" />
        {say("night")}
      </label>
    </div>
  );
}
