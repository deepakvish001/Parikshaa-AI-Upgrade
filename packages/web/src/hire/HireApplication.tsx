import { Head } from "./kit.tsx";

/** Comes in the next piece of lane L3. */
export default function Application(_: { readonly id: string }) {
  return (
    <div className="hj-pg">
      <Head title="My application" />
    </div>
  );
}
