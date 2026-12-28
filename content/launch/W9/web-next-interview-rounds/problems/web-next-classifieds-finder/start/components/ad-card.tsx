import { wards, type Ad } from "@/lib/ads";

export function AdCard({ ad }: { ad: Ad }) {
  return (
    <li className="ad">
      <h2>{ad.title}</h2>
      <p className="price">{ad.price === 0 ? "Free" : `₹${ad.price.toLocaleString("en-IN")}`}</p>
      <p>{ad.text}</p>
      <p className="soft">{wards.find((ward) => ward.slug === ad.ward)?.name}</p>
    </li>
  );
}
