import { Voronoi } from "@/components/dithercn/voronoi";
export function Field() { return <Voronoi matrix={window.playbookSettings.matrix} speed={window.playbookSettings.speed} cell={window.playbookSettings.scale} palette={["#f4f3e7", window.playbookSettings.accent]} className="absolute inset-0 size-full" />; }
