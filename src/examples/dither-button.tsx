import { DitherButton } from "@/components/dithercn/dither-button";

export function Actions() {
  return (
    <>
      <DitherButton color="blue" onClick={e => e.currentTarget.textContent = "Deployed"}>Deploy</DitherButton>
      <DitherButton variant="outline" fill="dotted" onClick={e => e.currentTarget.textContent = "Build completed"}>
        View logs
      </DitherButton>
    </>
  );
}
