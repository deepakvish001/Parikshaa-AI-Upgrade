import { getNotices } from "@/lib/notices";
import { wards } from "@/lib/wards";
import { putUp, takeDown } from "./actions";

export const dynamic = "force-dynamic";

export default async function DeskPage() {
  const notices = await getNotices();
  return (
    <main>
      <h1>News desk</h1>
      <form action={putUp}>
        <label>
          Ward
          <select name="ward">
            {wards.map(({ slug, name }) => (
              <option key={slug}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          Notice
          <input name="text" />
        </label>
        <button>Put up</button>
      </form>
      <h2>Up now</h2>
      <ul className="notices">
        {notices.map((notice) => (
          <li key={notice.id}>
            <span>{notice.text}</span>
            <small>{notice.ward}</small>
            <form action={takeDown.bind(null, notice.id)}>
              <button className="quiet" aria-label={`Take down: ${notice.text}`}>
                Take down
              </button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}
