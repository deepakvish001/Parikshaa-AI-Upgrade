export default async function WardPage({ params }: { params: Promise<{ ward: string }> }) {
  const { ward } = await params;
  return (
    <main>
      <h1>{ward}</h1>
    </main>
  );
}
