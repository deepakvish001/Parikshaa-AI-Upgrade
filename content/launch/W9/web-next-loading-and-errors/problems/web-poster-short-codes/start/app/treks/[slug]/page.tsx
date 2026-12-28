export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const name = slug.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");
  return (
    <main>
      <h1>{name}</h1>
      <p>Bring warm clothes and a bottle of water.</p>
    </main>
  );
}
