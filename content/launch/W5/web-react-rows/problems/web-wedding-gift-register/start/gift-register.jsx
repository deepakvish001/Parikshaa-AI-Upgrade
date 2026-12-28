import GiftRow from "./gift-row";

export default function GiftRegister({ gifts }) {
  // Your code: a GiftRow for every gift, not only for the first one.
  return (
    <>
      <p id="count">Gifts written: 1</p>
      <ol className="gifts">
        <GiftRow gift={gifts[0]} />
      </ol>
    </>
  );
}
