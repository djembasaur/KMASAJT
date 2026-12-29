import React, { useEffect, useRef, useState } from "react";

// Native lazy loading can start several screens ahead on slow connections.
// Keep the original URL in src and reserve the image's full layout box.
export default function DeferredImage(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!ref.current || "__KMA_PRERENDER__" in window) return;
    if (!window.IntersectionObserver) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: "400px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <img {...props} ref={ref} srcSet={near ? props.srcSet : "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs= 1x"} />;
}
