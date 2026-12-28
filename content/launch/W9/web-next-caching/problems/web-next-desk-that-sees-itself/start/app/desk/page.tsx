import { CampList } from "@/components/camp-list";
import { changeHelpline, moveCamp } from "./actions";

export default function DeskPage() {
  return (
    <main>
      <h1>The desk</h1>
      <CampList />
      <form className="card" action={moveCamp}>
        <div className="field">
          <label htmlFor="slug">Camp</label>
          <select id="slug" name="slug">
            <option value="nashik">Nashik</option>
            <option value="alibag">Alibag</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="day">New day</label>
          <input id="day" name="day" />
        </div>
        <button>Move</button>
      </form>
      <form className="card" action={changeHelpline}>
        <div className="field">
          <label htmlFor="helpline">Helpline</label>
          <input id="helpline" name="helpline" />
        </div>
        <button>Change</button>
      </form>
    </main>
  );
}
