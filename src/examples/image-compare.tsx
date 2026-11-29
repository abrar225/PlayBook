import { gardenImage } from "../art";
import { ImageCompare } from "@/components/dithercn/image-compare";

export function Showcase() {
  return (
    <ImageCompare
      src={gardenImage}
      alt="Garden study, dithered and original"
      className="w-full rounded-xl"
    />
  );
}
