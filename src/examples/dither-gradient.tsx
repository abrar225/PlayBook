import { DitherGradient } from "@/components/dithercn/dither-gradient";
export function Field() { return <DitherGradient matrix={window.playbookSettings.matrix} speed={window.playbookSettings.speed} cell={window.playbookSettings.scale} palette={["#f4f3e7", window.playbookSettings.accent]} className="absolute inset-0 size-full" />; }
