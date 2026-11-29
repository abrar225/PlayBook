import { gardenImage } from "../art";
import { ScrollRevealImage } from "@/components/dithercn/scroll-reveal-image";

export function Chapter() {
  return (
    <ScrollRevealImage
      src={gardenImage}
      alt="Garden study"
      className="aspect-video w-full rounded-xl"
    />
  );
}
