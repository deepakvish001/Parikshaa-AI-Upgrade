import { currentPerson } from "@/lib/person";

export default async function SavedPage() {
  const person = await currentPerson();
  return (
    <main>
      <h1>Saved stories</h1>
      {person ? (
        <ul className="stories">
          {person.saved.map((title) => (
            <li key={title}>
              <h2>{title}</h2>
            </li>
          ))}
        </ul>
      ) : (
        <p>Sign in to keep a story for later.</p>
      )}
    </main>
  );
}
