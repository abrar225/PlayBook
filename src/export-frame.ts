import {toPNG,toSVG,toCSS} from "./lib/dither/export";
export async function exportFrame(format:"png"|"svg"|"css"){
 const surface=document.querySelector("canvas");
 if(!surface)throw new Error("This renderer has no raster surface.");
 const canvas=document.createElement("canvas");const ratio=Math.min(1,1100/surface.width,800/surface.height);
 canvas.width=Math.max(1,Math.round(surface.width*ratio));canvas.height=Math.max(1,Math.round(surface.height*ratio));
 const context=canvas.getContext("2d")!;context.drawImage(surface,0,0,canvas.width,canvas.height);
 if(format==="png")return toPNG(canvas);
 const image=context.getImageData(0,0,canvas.width,canvas.height);
 const text=format==="svg"?toSVG(image):toCSS({kind:"image",image,format:"png"});
 return new Blob([text],{type:format==="svg"?"image/svg+xml":"text/css"});
}
