import MeterForm from "./meter-form";

export default function MeterPage() {
  return (
    <>
      <h1>Read your meters</h1>
      <p className="intro">Write what each meter shows today, and see the bill before it comes.</p>
      <div className="meters">
        <MeterForm place="House" last={4820} />
        <MeterForm place="Shop, new meter" last={0} />
      </div>
    </>
  );
}
