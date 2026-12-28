import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { signOut } from "@/app/actions";
import { readSession } from "@/lib/sessions";
import { findUser } from "@/lib/users";

const jobs = [
  { ward: "Ghat", title: "Ask the boatmen about the new timetable", due: "Before noon" },
  { ward: "Old Bazaar", title: "Picture of the lamp makers", due: "By 5 in the evening" },
  { ward: "Tekdi", title: "Who judges the kite contest?", due: "Tomorrow" },
];

export default async function DeskPage() {
  const id = (await cookies()).get("session")?.value;
  const session = id ? await readSession(id) : null;
  const user = session ? await findUser(session.userId) : null;
  if (!user) redirect("/sign-in");
  return (
    <main>
      <div className="desk-head">
        <div>
          <h1>The press desk</h1>
          <p className="intro">{`Signed in as ${user.name}`}</p>
        </div>
        <form action={signOut}>
          <button className="quiet">Sign out</button>
        </form>
      </div>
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
