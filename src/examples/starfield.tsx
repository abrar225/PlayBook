import { Starfield } from "@/components/dithercn/starfield";
export function Field() { return <Starfield matrix={window.playbookSettings.matrix} speed={window.playbookSettings.speed} cell={window.playbookSettings.scale} palette={["#f4f3e7", window.playbookSettings.accent]} className="absolute inset-0 size-full" />; }
