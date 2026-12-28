import { useKiosk } from "./kiosk";
import type { Lang } from "./words";

const languages: readonly { lang: Lang; name: string }[] = [
  { lang: "en", name: "English" },
  { lang: "hi", name: "Hinglish" },
];

export default function Switches() {
  const { lang, look, setLang, setLook, say } = useKiosk();
  return (
    <div className="switches">
      <div className="languages" role="group" aria-label={say("language")}>
        {languages.map((one) => (
          <button key={one.lang} type="button" aria-pressed={one.lang === lang} onClick={() => setLang(one.lang)}>{one.name}</button>
        ))}
      </div>
      <label className="night">
        <input type="checkbox" checked={look === "night"} onChange={(event) => setLook(event.target.checked ? "night" : "day")} />
        {say("night")}
      </label>
    </div>
  );
}
