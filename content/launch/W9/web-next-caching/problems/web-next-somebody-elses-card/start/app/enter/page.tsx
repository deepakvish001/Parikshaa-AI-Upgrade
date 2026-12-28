import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function enterWith(key: string) {
  "use server";
  (await cookies()).set("camp-key", key, { httpOnly: true, sameSite: "lax" });
  redirect("/card");
}

export default function EnterPage() {
  return (
    <main>
      <h1>Who are you?</h1>
      <form className="card">
        <nav>
          <button formAction={enterWith.bind(null, "k-4417")}>Enter as Asha</button>
          <button formAction={enterWith.bind(null, "k-9020")}>Enter as Ravi</button>
        </nav>
      </form>
    </main>
  );
}
