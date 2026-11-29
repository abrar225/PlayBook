import { DitherOrb } from "@/components/dithercn/dither-orb";
export function Field() { return <DitherOrb matrix={window.playbookSettings.matrix} speed={window.playbookSettings.speed} cell={window.playbookSettings.scale} color={window.playbookSettings.accent} className="absolute inset-0 size-full" />; }
