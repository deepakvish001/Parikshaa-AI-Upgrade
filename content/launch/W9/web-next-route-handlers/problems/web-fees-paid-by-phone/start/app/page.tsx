import { paidFees } from "@/lib/fees";

export const dynamic = "force-dynamic";

export default function Page() {
  const fees = paidFees();
  return (
    <main>
      <h1>Fees of this month</h1>
      <p className="soft">₹{fees.reduce((sum, fee) => sum + fee.rupees, 0)} have come in.</p>
      <ul>
        {fees.map((fee, i) => (
          <li key={i}>
            {fee.member}: ₹{fee.rupees}
          </li>
        ))}
      </ul>
    </main>
  );
}
