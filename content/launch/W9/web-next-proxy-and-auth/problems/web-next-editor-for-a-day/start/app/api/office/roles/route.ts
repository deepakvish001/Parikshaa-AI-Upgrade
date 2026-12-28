import { setRole } from "@/lib/users";

// The office's own program sends the roles here. In real life this address would have a lock of its own.
export async function POST(request: Request) {
  const { person, role } = await request.json();
  if (role !== "reporter" && role !== "editor") return new Response(null, { status: 400 });
  return new Response(null, { status: (await setRole(person, role)) ? 204 : 404 });
}
