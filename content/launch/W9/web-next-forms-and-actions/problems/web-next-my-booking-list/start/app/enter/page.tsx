import { redirect } from "next/navigation";
import { enterAs, leave } from "@/lib/session";

async function enter(name: string) {
  "use server";
  await enterAs(name);
  redirect("/");
}
async function goOut() {
  "use server";
  await leave();
  redirect("/");
}

export default function EnterPage() {
  return (
    <main>
      <h1>Who are you?</h1>
      <form className="card">
        <nav>
          <button formAction={enter.bind(null, "Asha")}>Enter as Asha</button>
          <button formAction={enter.bind(null, "Ravi")}>Enter as Ravi</button>
          <button formAction={goOut}>Leave</button>
        </nav>
      </form>
    </main>
  );
}
