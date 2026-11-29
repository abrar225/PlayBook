import { RetroGrid } from "@/components/dithercn/retro-grid";
export function Field() { return <RetroGrid matrix={window.playbookSettings.matrix} speed={window.playbookSettings.speed} cell={window.playbookSettings.scale} palette={["#f4f3e7", window.playbookSettings.accent]} className="absolute inset-0 size-full" />; }
