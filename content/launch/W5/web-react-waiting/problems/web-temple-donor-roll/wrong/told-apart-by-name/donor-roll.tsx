import { useEffect, useRef, useState } from "react";
import { donorPage, type DonorPage } from "./server";

export default function DonorRoll({ first }: { first: DonorPage }) {
  const [donors, setDonors] = useState(first.donors);
  const [page, setPage] = useState(1);
  const [last, setLast] = useState(first.last);
  const [step, setStep] = useState<"ready" | "waiting" | "failed">("ready");
  const [firstNew, setFirstNew] = useState<number | null>(null);
  const newRow = useRef<HTMLLIElement>(null);

  useEffect(() => newRow.current?.focus(), [firstNew]);

  async function more() {
    if (step === "waiting") return;
    setStep("waiting");
    try {
      const next = await donorPage(page + 1);
      // A new gift moves everyone down, so a page can begin with people who are here already.
      const fresh = next.donors.filter((donor) => !donors.some((old) => old.name === donor.name));
      setDonors([...donors, ...fresh]);
      setPage(page + 1);
      setLast(next.last);
      setFirstNew(fresh[0]?.id ?? null);
      setStep("ready");
    } catch {
      setStep("failed");
    }
  }

  return (
    <section className="roll" aria-label="Donors">
      <ul className="donors">
        {donors.map((donor) => (
          <li key={donor.id} className="donor" tabIndex={-1} ref={donor.id === firstNew ? newRow : null}>
            <span className="name">{donor.name}</span>
            <span className="gift">₹{donor.gift}</span>
            <span className="place">{donor.place}</span>
          </li>
        ))}
      </ul>
      {step === "failed" && <p role="alert">Could not bring more names.</p>}
      {last ? (
        <p className="all">That is everyone: {donors.length} names.</p>
      ) : (
        <button type="button" aria-disabled={step === "waiting"} onClick={more}>
          {step === "waiting" ? "Loading more names…" : "Show more names"}
        </button>
      )}
    </section>
  );
}
