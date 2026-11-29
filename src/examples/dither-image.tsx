import { gardenImage } from "../art";
import { DitherImage } from "@/components/dithercn/dither-image";

export function Cover() {
  return (
    <DitherImage
      src={gardenImage}
      alt="Garden study"
      preset="duotone"
      color="blue"
      className="aspect-video w-full rounded-xl"
    />
  );
}
