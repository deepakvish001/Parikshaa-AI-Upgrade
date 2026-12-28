import Image from "next/image";

export default function WinterMelaPage() {
  return (
    <main>
      <p className="ward">Tekdi</p>
      <h1>Winter mela on the hill</h1>
      <p className="intro">Three evenings of food, songs and the big wheel, from 9 to 11 January.</p>
      <Image className="wide" src="/photos/winter-mela.svg" alt="Stalls and a big wheel under strings of lights" width={1200} height={800} loading="eager" />
      <dl className="facts">
        <dt>Gates open</dt>
        <dd>4 in the afternoon</dd>
        <dt>Ticket</dt>
        <dd>₹20, children free</dd>
        <dt>Last bus down</dt>
        <dd>10:45 at night</dd>
      </dl>
    </main>
  );
}
