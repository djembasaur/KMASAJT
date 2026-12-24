import DeferredImage from "../components/DeferredImage";
import React, { useState } from "react";
import { english } from "../i18n/language";

export default function NurseryVideo() {
  const [playing, setPlaying] = useState(false);
  const file = "/video/sadnice-" + (english ? "en" : "sr");
  const title = english ? "Automated transplanting of raspberry plants" : "Automatizovano presađivanje sadnica maline";
  return (
    <figure className="relative bg-pine-950 aspect-video w-full overflow-hidden">
      {playing ? (
        <video className="block w-full h-full" controls playsInline autoPlay
          aria-label={title} poster={file + ".jpg"} src={file + ".mp4"} />
      ) : (
        <button type="button" className="group block relative w-full h-full focus-visible:outline-offset-[-4px]"
          aria-label={(english ? "Play video: " : "Pusti video: ") + title} onClick={() => setPlaying(true)}>
          <DeferredImage src={file + ".jpg"} alt="" width="960" height="540" loading="lazy" className="block w-full h-full object-cover" />
          <span className="absolute inset-0 grid place-items-center bg-black/10">
            <span className="grid place-items-center rounded-full bg-rasp-600 text-white shadow-lg w-14 h-14 sm:w-16 sm:h-16 transition-transform group-hover:scale-110">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
            </span>
          </span>
          <span className="absolute right-3 top-3 bg-black/70 text-white rounded px-2 py-1 text-xs font-mono">0:18</span>
        </button>
      )}
    </figure>
  );
}
