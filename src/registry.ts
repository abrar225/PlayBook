export type StudyKind = "legacy" | "motion" | "section" | "dither";
export interface Study {
  id:string; title:string; source:string; kind:StudyKind; category:string; group:string; key:string;
  tech:string; interaction:string; difficulty:string; desc:string; aliases:string[]; license:string;
  reference?:string; url?:string; install?:string; modes?:{value:string; label:string}[];
}
export interface Configuration { accent:string; duration:number; intensity:number; scale:number; start:number; }
export function validateRegistry(items:Study[]):Study[] {
  const ids=new Set<string>();
  for(const item of items){
    if(!item.id || ids.has(item.id) || !item.title || !item.desc || !item.group || !item.key) throw new Error("Invalid component registry entry: "+item.id);
    ids.add(item.id);
  }
  return items;
}
