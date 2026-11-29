import {exportFrame} from "./export-frame";
import {createRoot} from "react-dom/client";
import {createElement} from "react";
import {examples} from "./examples";

declare global {
  interface Window { playbookSettings: {key:keyof typeof examples, category:string, accent:string, scale:number, matrix:"bayer2"|"bayer4"|"bayer8"|"blue-noise", speed:number}; }
}
const settings = window.playbookSettings;
const host = document.getElementById("example")!;
host.dataset.group = settings.category;
document.documentElement.style.setProperty("--accent", settings.accent);
document.documentElement.style.setProperty("--dither-cell", settings.scale + "px");
const root = createRoot(host);
root.render(createElement(examples[settings.key]));
window.addEventListener("pagehide", () => root.unmount(), {once:true});

Object.assign(window,{exportFrame});
