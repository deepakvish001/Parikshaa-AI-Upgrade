import RuleCard from "./rule-card";

export default function RulesPage() {
  return (
    <main>
      <h1>Rules for sellers</h1>
      <div className="cards">
        <RuleCard title="Be ready by 9:30">The gates open at 10. Vans must be out before that.</RuleCard>
        <RuleCard title="Handloom only">Power loom cloth is not allowed, not even at a discount.</RuleCard>
        <RuleCard title="Show the price">Every piece carries a tag with its price in rupees.</RuleCard>
      </div>
    </main>
  );
}
