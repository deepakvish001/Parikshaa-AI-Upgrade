import { countRuleReads } from "@/lib/book";

export default function RulesPage() {
  countRuleReads();
  return (
    <main>
      <h1>Before you come</h1>
      <p>Sleep well, eat something, bring a photo card.</p>
    </main>
  );
}
