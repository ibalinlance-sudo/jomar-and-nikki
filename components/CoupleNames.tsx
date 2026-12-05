"use client";
import { useWedding } from "./WeddingProvider";

// The couple's names: the calligraphy artwork (wedding.namesImage, a transparent PNG drawn as a CSS mask so it takes
// the surrounding text colour) or, without one, "Groom & Bride" in the heading font.
export default function CoupleNames() {
  const w = useWedding();
  if (w.namesImage) {
    const mask = `url("${w.namesImage}")`;
    return <span className="names-art" role="img" aria-label={`${w.groom} & ${w.bride}`} style={{ WebkitMaskImage: mask, maskImage: mask }} />;
  }
  return <>{w.groom} <span className="amp">&amp;</span> {w.bride}</>;
}
