import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { signOut, signOutEverywhere } from "@/app/actions";
import { currentPerson } from "@/lib/person";
import { countSessionsOf } from "@/lib/sessions";

export const metadata = { title: "The desk | Nadipur Today" };

const jobs = [
  { ward: "Station Road", title: "Count the buses before eight", due: "Tomorrow morning" },
  { ward: "Mill Colony", title: "Ask who plants the new trees", due: "By 5 in the evening" },
  { ward: "Tekdi", title: "Photo of the empty water tank", due: "Before noon" },
];

export default async function DeskPage() {
  const person = await currentPerson();
  if (!person) {
    (await cookies()).delete("session");
    redirect("/sign-in");
  }

  const devices = await countSessionsOf(person.id);
  return (
    <main>
      <h1>The desk</h1>
      <p className="intro">{`Signed in as ${person.name}`}</p>
      <section className="card devices" aria-label="Devices">
        <p>{`Open on ${devices} ${devices === 1 ? "device" : "devices"}`}</p>
        <form action={signOut}>
          <button className="quiet">Sign out</button>
        </form>
        <form action={signOutEverywhere}>
          <button className="quiet">Sign out on all devices</button>
        </form>
      </section>
      <h2>Jobs for today</h2>
      <ul className="cards">
        {jobs.map((job) => (
          <li className="card" key={job.title}>
            <p className="ward">{job.ward}</p>
            <h3>{job.title}</h3>
            <p>{job.due}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
