import {DitherFade} from "@/components/dithercn/dither-fade";
export function Field(){
  return <div className="absolute inset-0" style={{background:"repeating-linear-gradient(125deg,#d5daa9 0 9px,#77815a 9px 17px)"}}>
    <DitherFade color={window.playbookSettings.accent} matrix={window.playbookSettings.matrix} cell={window.playbookSettings.scale} size="95%" side="bottom" />
  </div>;
}
