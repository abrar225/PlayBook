import { DitherText } from "@/components/dithercn/dither-text";

export function Hero() {
  return (
    <DitherText
      as="h1"
      color="blue"
      className="text-[clamp(2.25rem,10vw,6rem)] font-bold tracking-tight"
    >
      Field studies
    </DitherText>
  );
}
