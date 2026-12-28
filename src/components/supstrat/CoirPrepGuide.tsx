import React,{useEffect,useState} from "react";
import {text as t} from "../../data/quizData";
import {english} from "../../i18n/language";
import {Kicker} from "../../lib/ui";
import type {SubstratePackage} from "../../data/substratePackages";

type Format=SubstratePackage["type"];
const titles:Record<Format,string>={
 "open-top":t("Priprema otvorene vreće","Preparing an open-top bag"),
 "grow-bag":t("Priprema horizontalne vreće","Preparing a horizontal grow bag"),
 "block":t("Priprema presovanog bloka","Preparing a compressed block"),
 "starter-cube":t("Priprema kocke za rasad","Preparing a starter cube")
};
const chapters:Record<Exclude<Format,"grow-bag">,{poster:string;start:number;end:number}>={
 "open-top":{poster:"bag",start:3,end:15},
 "block":{poster:"block",start:15,end:27},
 "starter-cube":{poster:"cube",start:27,end:39}
};
function HorizontalScene(){
 return <svg viewBox="0 0 800 450" aria-hidden="true" className="block w-full bg-paper">
  <defs>
   <pattern id="horizontal-coir-grain" width="18" height="14" patternUnits="userSpaceOnUse"><rect width="18" height="14" fill="#92714e"/><path d="M1 6l6-3 4 2m-5 6 7-2m1-8 3 3" stroke="#543a28" strokeWidth="1.5"/><circle cx="3" cy="9" r="1.4" fill="#d3a46c"/></pattern>
   <clipPath id="horizontal-bag-boundary"><path d="M94 244Q400 224 706 244L695 336Q400 350 105 336Z"/></clipPath>
  </defs>
  <rect width="800" height="450" fill="#f4f1e7"/>
  <rect x="78" y="347" width="644" height="10" fill="#a3b39f"/><rect x="100" y="357" width="13" height="32" fill="#9da99a"/><rect x="686" y="357" width="13" height="32" fill="#9da99a"/>
  <path d="M94 244Q400 224 706 244L695 336Q400 350 105 336Z" fill="#fff" stroke="#647d62" strokeWidth="3"/>
  <g clipPath="url(#horizontal-bag-boundary)"><g className="remmy-coir-rise">
   <rect x="92" y="230" width="615" height="111" fill="url(#horizontal-coir-grain)"/>
  </g><path d="M93 251Q400 257 707 251V344H93Z" fill="white" opacity=".68"/></g>
  <path d="M95 244Q400 224 705 244" stroke="#647d62" fill="none" strokeWidth="2.5"/>
  {[205,400,595].map(x=><g key={x}><ellipse cx={x} cy="240" rx="37" ry="11" fill="#755238" stroke="#516850" strokeWidth="2"/><path d={"M"+x+" 171v38h-18"} stroke="#314938" strokeWidth="6" strokeLinecap="round" fill="none"/><g className="remmy-water-drop" opacity="0" fill="#70b8d3"><path d={"M"+(x-18)+" 194q-9 13 -7 18a7 7 0 0 0 14 0q2-5-7-18Z"}/></g><circle cx={x} cy="337" r="4" fill="#4e6f58"/><g className="remmy-drain-drop" stroke="#71b6d1" strokeWidth="4" strokeLinecap="round" opacity="0"><path d={"M"+x+" 342v14"}/></g></g>)}
  <path d="M156 171H645" stroke="#314938" strokeWidth="6" strokeLinecap="round"/>
  <g className="remmy-insert-plant">{[205,400,595].map(x=><g key={x}><path d={"M"+(x-17)+" 235h34l-5 19h-24z"} fill="#664329"/><path d={"M"+x+" 239v-111"} stroke="#46773f" strokeWidth="5" strokeLinecap="round" fill="none"/><path d={"M"+x+" 182q-42-47-71-32 10 47 71 32z"} fill="#78a35b" stroke="#486e48" strokeWidth="2"/><path d={"M"+x+" 161q44-54 64-37-7 43-64 37z"} fill="#719d55" stroke="#486e48" strokeWidth="2"/></g>)}</g>
  <text x="400" y="310" textAnchor="middle" fontSize="21" fontWeight="700" letterSpacing="2" fill="#1a3424" fontFamily="Arial,sans-serif">INSA ACTIVE PLUS</text>
 </svg>;
}
function PrepScene({format}:{format:Exclude<Format,"grow-bag">}){
 const block=format==="block",cube=format==="starter-cube";
 const x=block?170:cube?235:225,w=block?300:cube?170:190;
 const top=block?185:cube?205:165,bottom=block?285:cube?282:292,mid=x+w/2;
 const d=(...s:Array<string|number>)=>s.join(" ");
 const body=cube?d("M",x,top,"L",x+w,top,"L",x+w,bottom,"L",x,bottom,"Z"):d("M",x,top,"L",x+15,bottom,"L",x+w-15,bottom,"L",x+w,top,"Z");
 return <svg viewBox="0 0 640 360" className="w-full h-auto block bg-paper" aria-hidden="true">
  <defs><pattern id="coir-prep-grain" width="17" height="13" patternUnits="userSpaceOnUse"><rect width="17" height="13" fill="#92714E"/><path d="M1 6l6-3 4 2m-5 6 7-2m1-8 3 3" stroke="#5e3c28" strokeWidth="1.5" fill="none"/><circle cx="3" cy="9" r="1.4" fill="#d3a46c"/></pattern><clipPath id="coir-prep-container"><path d={body}/></clipPath></defs>
  <rect width="640" height="360" fill="#f4f1e7"/>
  <ellipse cx="320" cy="315" rx={175} ry="13" fill="#d1d6c9" opacity=".65"/>
  {cube&&<path d="M210 283h220l-7 17H217Z" fill="#839a84" stroke="#536e58" strokeWidth="2"/>}
  {block&&<path d="M154 177h332l-20 113H174Z" fill="#e5ebe2" stroke="#7c997e" strokeWidth="2"/>}
  <path d={body} fill={cube?"#b28d62":"#fff"} stroke="#55765d" strokeWidth="2.5"/>
  <g clipPath="url(#coir-prep-container)"><g className="remmy-coir-rise"><rect x={x-4} y={top} width={w+8} height={bottom-top+7} fill="url(#coir-prep-grain)"/><path d={d("M",x,top+7,"Q",mid-30,top-3,mid,top+7,"T",x+w,top+7)} fill="none" stroke="#5b3926" strokeWidth="3"/></g>{!cube&&!block&&<path d={d("M",x+3,top+10,"L",x+12,bottom-1,"L",x+w-12,bottom-1,"L",x+w-3,top+10,"Z")} fill="#fff" opacity=".38"/>}</g>
  <g className="remmy-water-drop" opacity="0" fill="#72b9d4" stroke="#4f88a0" strokeWidth="1">{[mid-75,mid-30,mid+30,mid+75].map((cx,i)=><path key={i} d={d("M",cx,top-90-i*6,"q-8 10-8 15a8 8 0 0 0 16 0q0-5-8-15Z")}/>)}</g>
  <g className="remmy-drain-drop" opacity="0" stroke="#71b6d1" strokeWidth="3" strokeLinecap="round">{[mid-58,mid,mid+58].map((cx,i)=><path key={i} d={d("M",cx,bottom+3,"v",14+i%2*4)}/>)}</g>
  {block?<g className="remmy-loosen" stroke="#e9d0a8" strokeWidth="5" strokeLinecap="round" fill="none"><path d={d("M",mid-85,top+21,"q45-17 70 2t70 3")}/><path d={d("M",mid-70,top+53,"q50-16 80 0t65 1")}/><path d={d("M",mid-60,top+82,"q45-12 65 0t60 0")}/></g>:<g className="remmy-insert-plant">
    {!cube&&<path d={d("M",mid-21,top-3,"h42l-5 37h-32Z")} fill="#694932" stroke="#4d3827" strokeWidth="1.8"/>}
    <path d={d("M",mid,top+3,"v-74")} stroke="#4c7e3e" strokeWidth="5" strokeLinecap="round"/>
    <path d={d("M",mid,top-48,"Q",mid-40,top-84,mid-61,top-70,"Q",mid-54,top-30,mid,top-48,"Z")} fill="#609948" stroke="#45793b" strokeWidth="1.7"/>
    <path d={d("M",mid,top-60,"Q",mid+40,top-98,mid+58,top-79,"Q",mid+53,top-42,mid,top-60,"Z")} fill="#80ac5b" stroke="#45793b" strokeWidth="1.7"/>
    <path d={d("M",mid,top-73,"Q",mid-9,top-116,mid+21,top-118,"Q",mid+42,top-93,mid,top-73,"Z")} fill="#609948" stroke="#45793b" strokeWidth="1.7"/>
   </g>}
  <path d={d("M",x,top,"Q",mid,top+9,x+w,top)} stroke="#55765d" strokeWidth="2.5" fill="none"/>
  {!cube&&!block&&<g fill="#5f7d61"><circle cx={mid-42} cy={bottom-4} r="3"/><circle cx={mid+42} cy={bottom-4} r="3"/><text x={mid} y={bottom-21} textAnchor="middle" fontSize="11" fontWeight="bold" fontFamily="Arial,sans-serif">INSA ACTIVE PLUS</text></g>}
 </svg>;
}

function FormatAnimation({format}:{format:Format}){
 const [run,setRun]=useState(0);
 const [state,setState]=useState<"idle"|"playing"|"paused"|"done">("idle");
 const [reduced,setReduced]=useState(()=>typeof window!=="undefined"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
 useEffect(()=>{const q=window.matchMedia("(prefers-reduced-motion: reduce)");const change=()=>{setReduced(q.matches);if(q.matches)setState("idle")};q.addEventListener("change",change);return()=>q.removeEventListener("change",change)},[]);
 function play(){if(reduced)return;if(state==="playing")setState("paused");else if(state==="paused")setState("playing");else{setRun(r=>r+1);setState("playing")}}
 return <><div key={run} className="remmy-prep-animation relative overflow-hidden" data-animated={state!=="idle"&&!reduced} data-paused={state==="paused"}>{format==="grow-bag"?<HorizontalScene/>:<PrepScene format={format}/>}{state!=="idle"&&!reduced&&<span className="remmy-prep-timer" onAnimationEnd={()=>setState("done")} aria-hidden="true"/>}</div>
 <div className="mt-3 flex flex-wrap items-center gap-3">
  {!reduced&&<button onClick={play} type="button" className="btn btn-rasp px-5 py-3">{state==="playing"?t("Pauzirajte animaciju","Pause animation"):state==="paused"?t("Nastavite animaciju","Resume animation"):state==="done"?t("Ponovite animaciju","Replay animation"):t("Pokrenite animaciju","Play animation")}</button>}
  <span className="text-xs text-ink/75" role="status">{reduced?t("Statičan prikaz završnog koraka","Static final step"):t("Animirani prikaz pripreme · bez zvuka","Animated preparation · silent")}</span>
 </div></>;
}
function PreparationVideo({format,title}:{format?:Exclude<Format,"grow-bag">;title:string}){
 const chapter=format?chapters[format]:undefined, lang=english?"en":"sr";
 const source="/video/insa-active-plus-preparation-"+lang+".mp4",poster="/video/insa-active-plus-"+(chapter?.poster??"bag")+"-"+lang+".jpg";
 return <video aria-label={title} poster={poster} src={source+(chapter?"#t="+chapter.start+","+chapter.end:"")} controls muted playsInline preload="none"
  onSeeking={e=>{if(!chapter)return;const v=e.currentTarget;if(v.currentTime<chapter.start-.15||v.currentTime>chapter.end+.15)v.currentTime=chapter.start}}
  onTimeUpdate={e=>{if(chapter&&e.currentTarget.currentTime>=chapter.end){e.currentTarget.pause()}}}/>;
}
export function CoirPrepGuide({items}:{items?:SubstratePackage[]}){
 const format=items?.[0]?.type;
 const title=format?titles[format]:t("Animirani vodič za pripremu supstrata","Animated coir preparation guide");
 const caption=format==="grow-bag"?t("Položite vreću na oslonac, postepeno navlažite supstrat, proverite drenažu i presadite sadnice tek kada se supstrat ravnomerno proširi.","Lay the bag on a support, hydrate gradually, check drainage and transplant only after the medium has expanded evenly."):format==="block"?t("Natopite blok u čistoj posudi, postepeno dodajte vodu prema deklaraciji i rastresite materijal pre punjenja posuda za uzgoj. Proverite obradu i zapreminu konkretnog bloka.","Hydrate the block in a clean container, gradually adding water as directed on the label. Loosen the expanded medium before filling growing containers. Verify the treatment and volume of the specific block."):t("Pripremu, količinu vode i vreme natapanja prilagodite deklaraciji i kulturi. Pre sadnje proverite ravnomernu vlažnost i drenažu.","Adjust preparation, water quantity and hydration time to the label and crop. Check even moisture and drainage before planting.");
 return <section id="animirana-priprema" className="scroll-mt-24 bg-paper border-y border-pine-800/10">
  <div className="coir-wrap py-10 lg:py-14">
   <Kicker>INSA ACTIVE PLUS · {format?t("Priprema i upotreba","Preparation and use"):t("Video uputstvo","Video guide")}</Kicker>
   <h2 className="mt-3 font-display font-black text-pine-950 text-[clamp(1.8rem,3.5vw,2.9rem)] leading-tight">{title}</h2>
   <figure className="coir-prep-wide mt-6">
    {format?<FormatAnimation format={format}/>:<PreparationVideo title={title}/>}
    <figcaption className="mt-3 px-2 pb-1 text-sm text-ink/75">{caption}</figcaption>
   </figure>
  </div>
 </section>;
}
