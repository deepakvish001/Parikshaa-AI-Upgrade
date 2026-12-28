import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { TrekList } from "@/components/trek-list";

export default async function Page() {
  const text = await readFile(join(process.cwd(), "lib", "register.txt"), "utf8");
  return (
    <main>
      <h1>Winter treks</h1>
      <TrekList text={text} />
    </main>
  );
}
