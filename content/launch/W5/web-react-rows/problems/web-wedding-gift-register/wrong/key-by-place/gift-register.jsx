import GiftRow from "./gift-row";

export default function GiftRegister({ gifts }) {
  return (
    <>
      <p id="count">Gifts written: {gifts.length}</p>
      <ol className="gifts">
        {gifts.map((gift, index) => (
          <GiftRow key={index} gift={gift} />
        ))}
      </ol>
    </>
  );
}
