import {installTransport} from './transport.js';
const assets=new Map();
function fetchText(url){
 if(!assets.has(url))assets.set(url,fetch(new URL(url,import.meta.url)).then(r=>{if(!r.ok)throw Error('Could not load '+url);return r.text()}).catch(err=>{assets.delete(url);throw err}));return assets.get(url);
}
export const defaults={accent:'#416a4c',duration:7,intensity:1,scale:3,matrix:'bayer4',speed:1,start:.075};
export const htmlSafe=s=>String(s).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const safeJSON=v=>JSON.stringify(v,null,2).replace(/</g,'\\u003c');
const script=s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'</script>';
const legacyCSS='body{margin:0!important}.st,.stage{width:100%!important;min-height:230px!important;height:100svh!important;border:0!important;border-radius:0!important}.legacy-scroll{height:200svh}.legacy-scroll .st,.legacy-scroll .stage{position:sticky;top:0}';
const asLines=v=>v.filter(Boolean).join('\n\n');
export async function compose(entry,config,mode=entry.initial){
 const param={...config,key:entry.key,kind:entry.kind,title:entry.title,category:entry.category,interaction:entry.interaction};
 const files={}, code={}, style={};let markup='<div><main id="demo" tabindex="0" aria-label="'+htmlSafe(entry.title)+'"></main></div>',notice=entry.license;
 if(entry.kind==='dither'){
  markup='<main id="demo"><div id="example"></div></main>';
  const [css,js,sources,credits]=await Promise.all([fetchText('vendor/dither.css'),fetchText('vendor/dither.js'),fetchText('sources/'+entry.id+'.json'),fetchText('vendor/notices.txt')]);
  Object.assign(files,JSON.parse(sources));style['dither.css']=css;code['dither.js']=js;notice=credits;
  if(entry.key==='scroll-reveal-image')style['scroll.css']='body{height:220svh}#demo{height:140svh;align-items:end}';
 }else if(entry.kind==='legacy'){
  const legacy=JSON.parse(await fetchText('legacy.json'));const original=legacy.entries[Number(entry.key)-1],variant=legacy.studies.find(s=>String(s.sourceId)===String(mode));const isRef=mode==='ref';
  if(mode==='note'){code['technique.js']=await fetchText('recipes/toolkit.js')}
  else if(isRef){
   param.legacyEntry=original;markup='<div class="st" tabindex="0" data-mode="ref" data-f="'+htmlSafe(original[4])+'"></div>';
   style['preview.css']=await fetchText('../design.css')+legacyCSS;code['effect.js']=await fetchText('vendor/reference-runtime.js');
  }else{
   if(!variant)throw Error('Unknown study variation');param.legacyStudy=variant;param.interaction=variant.trigger;
   markup='<div class="stage" tabindex="0" aria-label="'+htmlSafe(variant.name)+'"><span class="hint"></span></div>';style['preview.css']=(await fetchText('../studios.css')).replaceAll(':host',':root')+legacyCSS;
   code['effect.js']=await fetchText('vendor/studio-runtime.js');notice=await fetchText('../assets/credits.txt');
  }
 }else{
  const [css,art,fx,boot]=await Promise.all([fetchText('recipes/stage.css'),fetchText('recipes/art.js'),fetchText('recipes/'+entry.group+'.js'),fetchText('recipes/boot.js')]);
  style['stage.css']=css;code['art.js']=art;code[entry.group+'.js']=fx;code['boot.js']=boot;
 }
 const cfg='window.playbookSettings = '+safeJSON(param)+';';
 if(entry.kind==='dither'){
  const name='examples/'+entry.key+'.tsx',contents=files[name],component=contents.match(/export (?:default )?function (\w+)/)?.[1];
  if(component){
    const values={accent:config.accent,scale:config.scale,matrix:config.matrix,speed:config.speed};
    if(contents.includes('window.playbookSettings'))files[name]='const settings = '+safeJSON(values)+' as const;\n'+contents.replaceAll('window.playbookSettings','settings');
    files['Usage.tsx']='"use client";\nimport type { CSSProperties } from "react";\nimport { '+component+' } from "./examples/'+entry.key+'";\nimport "./dither.css";\n\nexport default function Study() {\n  return <main id="demo" style={{"--accent": '+JSON.stringify(config.accent)+', "--dither-cell": "'+config.scale+'px"} as CSSProperties}><div id="example" data-group="'+entry.category+'"><'+component+' /></div></main>;\n}\n';
  }
 }
 const transport='('+installTransport.toString()+')();';
 const html='<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+htmlSafe(entry.title)+'</title>\n<style>'+Object.values(style).join('\n').replace(/<\/style/gi,'<\\/style')+'</style>\n</head><body>\n'+markup+'\n'+script(cfg)+'\n'+script(transport)+'\n'+Object.values(code).map(script).join('\n')+'\n<script type="text/plain" id="credits">'+notice.replace(/<\/script/gi,'<\\/script')+'</script>\n</body></html>';
 const first=entry.kind==='dither'?'examples/'+entry.key+'.tsx':Object.keys(code).find(k=>k!== 'art.js')||'component.html';
 const pack={'settings.js':cfg,...files,...code,...style,'transport.js':transport,'component.html':html,'CREDITS.txt':notice};
 return {html,files:pack,first,param};
}
export function makePrompt(entry,config,agent,mode){
 const runtime=entry.kind==='dither'?'Use the upstream '+entry.title+' component with React and its dithercn engine. '+entry.install+'. Include theme tokens and utility classes.':'Use '+entry.tech+' and recreate the described behavior in a component that can be mounted independently.';
 const selected=entry.modes?.find(m=>m.value===mode)?.label;
 const evidence=entry.reference?entry.kind==='legacy'?'Suggested production tool: '+entry.reference+'.':'Visual reference: '+entry.reference+'.':'';
 const behavior=entry.interaction==='Scroll'?'Map scroll position to progress in both directions. Keep a complete static composition under reduced motion.':entry.interaction==='Drag / keys'?'Expose drag, touch and arrow-key input. Make pause and replay available.':'Keep the '+entry.interaction.toLowerCase()+' behavior functional with native keyboard-accessible controls as applicable.';
 const target=({Codex:'Inspect this repository, edit its files and run its existing verification commands.', 'Claude Code':'Read the project conventions, implement the component and exercise it in a browser.',Antigravity:'Implement the component in the active workspace and verify pointer, keyboard and narrow-screen behavior in the preview.',Universal:'Follow the project conventions and verify the working component at desktop and phone widths.'})[agent];
 const settings=entry.kind==='dither'?{accent:config.accent,cell:config.scale,...(entry.shaderControls?{matrix:config.matrix,speed:config.speed}:{})}:entry.kind==='legacy'?{variant:selected,cycleSeconds:config.duration}:entry.kind==='section'?{accent:config.accent,cycleSeconds:config.duration}:{accent:config.accent,cycleSeconds:config.duration,intensity:config.intensity};
 return asLines(['Implement “'+entry.title+'”'+(selected?' ('+selected+')':'')+' as a responsive, reusable frontend component. '+target,entry.desc+' '+behavior,runtime,evidence,entry.url?'Reference documentation: '+entry.url:undefined,'Apply these selected defaults: '+JSON.stringify(settings)+'. Preserve the aspect ratio on narrow screens, contain overflow within the preview, and make all text legible. Favor smooth eased changes for transitions and continuous phase for looping motion.','Pause work offscreen and on background tabs. Dispose of graphics resources, input handlers and timers on unmount. Honor prefers-reduced-motion and provide a stable fallback when optional hardware or permissions are unavailable.','Verify the default state, interaction, repeat or reset behavior, keyboard access and a phone-width layout. Return complete implementation files, dependencies and a working usage example.']);
}

