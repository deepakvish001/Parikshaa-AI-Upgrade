import { DonorForm } from "@/components/donor-form";
import { countDonors } from "@/lib/donors";

export default async function Page() {
  return (
    <main>
      <h1>Register as a donor</h1>
      <p className="note">{`${await countDonors()} people have registered.`}</p>
      <DonorForm />
    </main>
  );
}
