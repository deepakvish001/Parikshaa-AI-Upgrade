import { Head } from "./kit.tsx";

/** Comes in the next piece of lane L3. */
export default function Apply(_: { readonly company: string; readonly code: string }) {
  return (
    <div className="hj-pg">
      <Head title="Apply" />
    </div>
  );
}
