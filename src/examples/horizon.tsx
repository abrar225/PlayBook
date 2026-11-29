import { Horizon } from "@/components/dithercn/horizon";
export function Field() { return <Horizon matrix={window.playbookSettings.matrix} speed={window.playbookSettings.speed} cell={window.playbookSettings.scale} skyColor={window.playbookSettings.accent} className="absolute inset-0 size-full" />; }
