// Illustrations for the Order of the Day (files in /public/weddingtimeline). Pick one per moment in the dashboard.

export type ScheduleItem = { label: string; note?: string; icon?: string; time?: string };

export const timelineIcons = [
  { value: "entourage", label: "Entourage call time", src: "/weddingtimeline/Wedding Entourage Call Time Logo.png", match: /entourage|call time|bridal party/ },
  { value: "guests", label: "Guests arrive", src: "/weddingtimeline/Elegant Wedding Guests Arrive Sign.png", match: /guest|arriv/ },
  { value: "church", label: "Church", src: "/weddingtimeline/arrival.png", match: /church|parish|mass/ },
  { value: "couple", label: "Bride & groom", src: "/weddingtimeline/arrivalimage.png", match: /couple|bride|groom|entrance/ },
  { value: "bells", label: "Wedding bells", src: "/weddingtimeline/assemble.png", match: /bell|assembl|procession/ },
  { value: "rings", label: "Wedding ceremony", src: "/weddingtimeline/WeddingCeremony.png", match: /ceremony|vow|ring/ },
  { value: "camera", label: "Photo session", src: "/weddingtimeline/PhotoSession.png", match: /photo|picture/ },
  { value: "program", label: "Program start", src: "/weddingtimeline/reception welcom.png", match: /reception|program|welcome/ },
  { value: "cocktail", label: "Cocktail hour", src: "/weddingtimeline/CockTailHour.png", match: /cocktail|toast|drink/ },
  { value: "dinner", label: "Dinner / lunch", src: "/weddingtimeline/DinnerService.png", match: /dinner|lunch|meal|food|eat/ },
  { value: "cake", label: "Cake cutting", src: "/weddingtimeline/cakecutting.png", match: /cake/ },
  { value: "dance", label: "Dance", src: "/weddingtimeline/dance.png", match: /dance/ },
  { value: "car", label: "Send-off / after party", src: "/weddingtimeline/SendOff.png", match: /send|after party|farewell|goodbye/ },
] as const;

// Most specific first, so "Family & Entourage Photos" gets the camera and "Toasts, First Dance" the shoes.
const GUESS_ORDER = ["camera", "cake", "dance", "cocktail", "dinner", "car", "rings", "entourage", "guests", "program", "church", "couple", "bells"];

/** The chosen icon's file, or a guess from the moment's name ("none" hides it). */
export function iconFor(it: ScheduleItem): string | undefined {
  if (it.icon === "none") return undefined;
  const name = it.label.toLowerCase();
  const pick = timelineIcons.find((x) => x.value === it.icon)
    ?? GUESS_ORDER.map((v) => timelineIcons.find((x) => x.value === v)!).find((x) => x.match.test(name));
  return pick?.src;
}

/** A small optimized copy (WebP, 384px) served by Next, so the big PNGs are never sent as is. */
export const iconUrl = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=384&q=75`;
