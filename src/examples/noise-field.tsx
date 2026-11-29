import { NoiseField } from "@/components/dithercn/noise-field";
export function Field() { return <NoiseField matrix={window.playbookSettings.matrix} speed={window.playbookSettings.speed} cell={window.playbookSettings.scale} palette={["#f4f3e7", window.playbookSettings.accent]} className="absolute inset-0 size-full" />; }
