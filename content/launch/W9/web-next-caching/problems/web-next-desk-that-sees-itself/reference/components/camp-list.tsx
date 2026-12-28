import { unstable_cache } from "next/cache";
import { readCamps } from "@/lib/book";

// The answer is kept, for every page that shows the list, until somebody says that "camps" is old.
const keptCamps = unstable_cache(readCamps, ["all-camps"], { tags: ["camps"] });

export async function CampList() {
  const camps = await keptCamps();
  return (
    <ul className="rows">
      {camps.map((camp) => (
        <li key={camp.slug}>{`${camp.town}: ${camp.day}`}</li>
      ))}
    </ul>
  );
}
