import { currentPerson } from "@/lib/person";

const stories = [
  { ward: "Ghat", title: "Boat race on the first Sunday", lead: "Nine boats, one bend in the river, and a brass cup from 1962." },
  { ward: "Old Bazaar", title: "Old Bazaar gets its lamps back", lead: "The lane of the coppersmiths is lit again until eleven at night." },
  { ward: "Mill Colony", title: "Three new books in the reading room", lead: "All three are by people who grew up in this town." },
];

export default async function FrontPage() {
  const person = await currentPerson();
  return (
    <main>
      <h1>{person ? `Good morning, ${person.name}` : "Good morning, Nadipur"}</h1>
      <ul className="stories">
        {stories.map((story) => (
          <li key={story.title}>
            <p className="ward">{story.ward}</p>
            <h2>{story.title}</h2>
            <p>{story.lead}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
