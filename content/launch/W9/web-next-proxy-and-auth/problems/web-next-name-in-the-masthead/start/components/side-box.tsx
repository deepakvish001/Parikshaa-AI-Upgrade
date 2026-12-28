import { currentPerson } from "@/lib/person";

export async function SideBox() {
  const person = await currentPerson();
  return (
    <aside className="card" aria-label="Your corner">
      <h2>Your corner</h2>
      {person ? (
        <>
          <p>{`Ward: ${person.ward}`}</p>
          <p>{`Saved stories: ${person.saved.length}`}</p>
        </>
      ) : (
        <p>Sign in to see your ward and your saved stories.</p>
      )}
    </aside>
  );
}
