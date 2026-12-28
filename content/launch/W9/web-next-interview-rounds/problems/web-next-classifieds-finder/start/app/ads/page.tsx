import { AdCard } from "@/components/ad-card";
import { AdForm } from "@/components/ad-form";
import { getAds } from "@/lib/ads";

export default async function AdsPage() {
  const ads = await getAds();
  return (
    <main>
      <h1>Small ads</h1>
      <AdForm />
      <ul className="ads">
        {ads.map((ad) => (
          <AdCard key={ad.id} ad={ad} />
        ))}
      </ul>
    </main>
  );
}
