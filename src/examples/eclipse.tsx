import { Eclipse } from "@/components/dithercn/eclipse";
export function Field() { return <Eclipse matrix={window.playbookSettings.matrix} speed={window.playbookSettings.speed} cell={window.playbookSettings.scale} skyColor={window.playbookSettings.accent} className="absolute inset-0 size-full" />; }
