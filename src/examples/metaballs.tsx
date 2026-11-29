import { Metaballs } from "@/components/dithercn/metaballs";
export function Field() { return <Metaballs matrix={window.playbookSettings.matrix} speed={window.playbookSettings.speed} cell={window.playbookSettings.scale} palette={["#f4f3e7", window.playbookSettings.accent]} className="absolute inset-0 size-full" />; }
