import { useState, useEffect } from "react";

export default function useCanHover() {
  const query = "(hover: hover) and (pointer: fine)";
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    // 1. Check via media query
    const media = window.matchMedia(query);
    if (media.matches) {
      setCanHover(true);
    }

    // 2. Fallback — detect actual mouse movement
    const handleMouseMove = () => setCanHover(true);

    window.addEventListener("mousemove", handleMouseMove, { once: true });
    media.addEventListener("change", (e) => setCanHover(e.matches));

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      media.removeEventListener("change", (e) => setCanHover(e.matches));
    };
  }, []);

  return canHover;
}
