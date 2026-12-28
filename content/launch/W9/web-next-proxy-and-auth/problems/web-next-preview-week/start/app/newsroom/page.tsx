import Link from "next/link";

const people = [
  { name: "Meera Joshi", work: "Reports from the Ghat and the river" },
  { name: "Irfan Shaikh", work: "Sport, schools and Station Road" },
  { name: "Lata Pawar", work: "Editor, and the last pair of eyes" },
];

export default function NewsroomPage() {
  return (
    <main>
      <h1>The newsroom</h1>
      <p className="intro">Three people and one kettle, above the post office.</p>
      <ul className="cards">
        {people.map((person) => (
          <li className="card" key={person.name}>
            <h2>{person.name}</h2>
            <p>{person.work}</p>
          </li>
        ))}
      </ul>
      <p>
        <Link href="/">Back to the front page</Link>
      </p>
    </main>
  );
}
