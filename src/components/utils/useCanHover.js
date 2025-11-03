import { useState, useEffect } from "react";

export default function useCanHover() {
  const query = "(hover: hover) and (pointer: fine)";
  const [canHover, setCanHover] = useState(
    () => window.matchMedia(query).matches
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const handler = (e) => setCanHover(e.matches);
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);

  return canHover;
}
