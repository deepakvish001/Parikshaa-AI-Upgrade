import { BigScreen } from "@/components/big-screen";
import { PhotoWall } from "@/components/photo-wall";

export default function Page() {
  return (
    <main>
      <h1>The photo wall</h1>
      <blockquote>Send us your town. We hang six new pictures every week.</blockquote>
      <PhotoWall />
      <BigScreen />
    </main>
  );
}
