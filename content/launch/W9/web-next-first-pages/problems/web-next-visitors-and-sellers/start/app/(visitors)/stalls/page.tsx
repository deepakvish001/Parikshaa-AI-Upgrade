import StallCard from "./stall-card";

export default function StallsPage() {
  return (
    <main>
      <h1>Stalls</h1>
      <div className="cards">
        <StallCard name="Paithani House">Silk sarees with peacock borders, from Yeola.</StallCard>
        <StallCard name="Kutch Wool">Shawls and rugs in camel and sheep wool.</StallCard>
        <StallCard name="Pochampally Looms">Ikat in cotton and silk, cut by the metre.</StallCard>
      </div>
    </main>
  );
}
