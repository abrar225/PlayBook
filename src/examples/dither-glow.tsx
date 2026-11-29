import { DitherGlow } from "@/components/dithercn/dither-glow";
export function Field() { return <DitherGlow matrix={window.playbookSettings.matrix} speed={window.playbookSettings.speed} cell={window.playbookSettings.scale} palette={["#f4f3e7", window.playbookSettings.accent]} className="absolute inset-0 size-full" />; }
