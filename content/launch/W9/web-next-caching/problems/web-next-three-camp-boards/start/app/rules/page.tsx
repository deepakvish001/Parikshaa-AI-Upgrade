import { readRules } from "@/lib/camp";

export const dynamic = "force-dynamic";

export default async function RulesPage() {
  const rules = await readRules();
  return (
    <main>
      <h1>Before you come</h1>
      <ul className="rows">
        {rules.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
    </main>
  );
}
