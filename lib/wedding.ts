import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
import type { ScheduleItem } from "./timeline";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // Bumped when the built-in content changes in a way that must replace what the dashboard saved (see upgradeContent).
  contentVersion: 4,
  // The site shows the groom first: "Jomar & Nikki"
  groom: "Jomar",
  bride: "Nikki",
  groomFull: "Jomar", // TODO: full names for the invitation card
  brideFull: "Nikki",
  monogram: ["J", "N"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // transparent PNG, dark shapes (made from monogram.png)
  // the names in calligraphy, shown instead of typed names in the hero and on the opening screen ("" = typed names)
  namesImage: "/monogram/names-web.png",
  sealImage: "/monogram/seal-web.webp", // wax seal on the envelope (transparent image, made from seal.png)
  hashtag: "", // TODO: the couple's wedding hashtag ("" hides it)

  // ISO date with Philippine timezone offset (+08:00) — ceremony start
  dateISO: "2027-01-23T09:30:00+08:00",
  dateLabel: "January 23, 2027",

  meta: {
    title: "Jomar & Nikki · January 23, 2027",
    description: "You are cordially invited to celebrate the wedding of Jomar & Nikki on January 23, 2027 at the Diocesan Shrine and Parish of San Isidro Labrador, Pulilan, Bulacan.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (1200×630) — made from public/images/details/LinkPreview.png
    image: "/og/link-preview.jpg",
  },

  // Background music. TikTok links can't be played directly — save the song as an mp3
  // in /public/music and set e.g. "/music/song.mp3". Source: https://vt.tiktok.com/ZSpDoaxwU/
  music: "/audio/Tahanan%20-%20Wedding%20Version%20%28c%29%20El%20Manu%20%26%20Jessy%20Kang%20%5BOfficial%20Audio%5D.mp3", // "Tahanan (Wedding Version)" — El Manu & Jessy Kang; loops after the envelope opens

  ceremony: {
    label: "Ceremony",
    name: "Diocesan Shrine and Parish of San Isidro Labrador",
    address: "National Road, 54 Pulilan Regional Rd, Poblacion, Pulilan, 3005 Bulacan",
    time: "9:30 AM",
    image: "ceremony",
    images: ["/images/details/ceremony.webp", "/images/details/ceremony2.webp"] as string[],
    mapUrl: "https://maps.app.goo.gl/Vmq541D8KGkxv3qP7",
  },
  reception: {
    label: "Reception",
    name: "De Guzman Resort and Pavilion",
    address: "Tinijero, Pulilan, Bulacan",
    time: "Immediately follows the ceremony",
    image: "reception",
    images: ["/images/details/reception1.webp", "/images/details/reception2.webp"] as string[],
    mapUrl: "https://maps.app.goo.gl/zuJ2Y1ZfnRDazYin6",
  },

  // Save the Date film (YouTube), shown right after the calendar. Paste any YouTube link in the dashboard.
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "https://youtu.be/6_MNfNybxA8",
    thumbnail: "", // YouTube's own thumbnail
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // Love story timeline (after the video). Each chapter: when, title, text and a photo. Edit in the dashboard.
  loveStory: {
    eyebrow: "How it all began",
    title: "Our Love Story",
    intro: "Every love story is beautiful, but ours is our favorite. Here are a few of the chapters that led us to forever.",
    chapters: [
      { when: "Once upon a time", title: "The Day We Met", image: "/images/portrait/couples%20(17).webp",
        text: "It began on an ordinary day that turned out to be anything but. A simple hello, a shared laugh, and a conversation that neither of us wanted to end." },
      { when: "Not long after", title: "Our First Date", image: "/images/portrait/couples%20(16).webp",
        text: "Nervous smiles, good food and hours that felt like minutes. By the end of the night we both knew this was the start of something special." },
      { when: "Through the years", title: "Growing Together", image: "/images/portrait/couples%20(13).webp",
        text: "Adventures and quiet days, challenges and celebrations — through every season we learned that home is wherever we are together." },
      { when: "One unforgettable day", title: "The Question", image: "/images/portrait/couples%20(11).webp",
        text: "With a full heart and a little trembling, one question was asked — and the answer was the easiest “yes” ever spoken." },
      { when: "January 23, 2027", title: "Forever Begins", image: "/images/portrait/couples%20(10).webp",
        text: "Now we begin our greatest chapter yet, and we would love for you to be there as we say “I do.”" },
    ] as StoryChapter[],
  },

  // Order of the day: each moment has a name, an optional note and an illustration (see lib/timeline.ts). Edit in the dashboard.
  schedule: [ // TODO: confirm the moments after the ceremony with the couple
    { label: "Entourage Call Time", note: "For the bridal party and family", icon: "entourage" },
    { label: "Guest Arrival", note: "Please be seated before the bridal entrance", icon: "guests" },
    { label: "Wedding Ceremony", note: "Diocesan Shrine and Parish of San Isidro Labrador", icon: "rings" },
    { label: "Family & Entourage Photos", note: "At the church, right after the ceremony", icon: "camera" },
    { label: "Reception Begins", note: "De Guzman Resort and Pavilion", icon: "program" },
    { label: "Cocktail Hour", icon: "cocktail" },
    { label: "Wedding Lunch", icon: "dinner" },
    { label: "Cake Cutting", icon: "cake" },
    { label: "Toasts, First Dance & Program", icon: "dance" },
    { label: "Send-off", icon: "car" },
  ] as ScheduleItem[],

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro:
      "Coming from out of town to celebrate with us? Thank you for making the trip. Pulilan is where we will say “I do,” so we picked a few places close to the church and the reception, where you can rest well before and after our day.",
    note: "Rooms may fill up around the wedding date, so we suggest booking early. If you need any help planning your stay, just message us and we’ll gladly help.",
    hotels: [
      {
        name: "Aerostop Hotel & Restaurant",
        address: "Plaridel Airport, Lumang Bayan, Plaridel, 3004 Bulacan",
        mapUrl: "https://maps.app.goo.gl/ce5AGeL46H2ajr7E6",
        note: "Right by the Plaridel Airport, a short drive from the church. With its own restaurant, it makes for an easy morning: breakfast, get ready, and you’re at the church in time for our 9:30 AM ceremony.",
        images: ["/images/details/Hotel1.webp"],
        hidden: false,
      },
      {
        name: "Villa Lorenzo Resort",
        address: "Poblacion, Pulilan, Bulacan",
        mapUrl: "https://maps.app.goo.gl/Zr3j35osjAHWBLfd7",
        note: "In Poblacion, just minutes from the church. A relaxed resort stay, perfect if you’d like to turn our wedding into a little weekend getaway in Pulilan.",
        images: ["/images/details/Hotel2.webp"],
        hidden: false,
      },
      {
        name: "Balai Alegria",
        address: "Pulilan Regional Rd, Pulilan, 3005 Bulacan",
        mapUrl: "https://maps.app.goo.gl/yG6V6wXhm8NyDfnc9",
        note: "On Pulilan Regional Road, the same road as the church. A quiet, homey place to stay, with easy access to both the ceremony and the reception.",
        images: ["/images/details/Hotel3.webp"],
        hidden: false,
      },
    ] as Hotel[],
  },

  motif: [
    { name: "Slate Blue", hex: "#555F7D" },
    { name: "Cornflower Blue", hex: "#87A5CD" },
    { name: "Dusty Blue", hex: "#91A5B9" },
    { name: "Dusty Rose", hex: "#AF827D" },
    { name: "Blush Pink", hex: "#F0E1E1" },
  ],

  dressCode: {
    subtitle: "For our guests", // under the title; "" = none
    guideImage: "/images/details/guest.webp", // attire illustration under the banner; "" = none
    showGuide: true,
    kind: "Semi Formal/Formal", // heading above the color circles; "" = none
    showMotif: true, // the color circles
    intro: "You may choose any of the colors above in a semi-formal or formal attire. No shades of white, please.", // "" = none
    showGroups: true, // the Principal Sponsors / Guests dropdowns
    groups: [
      {
        title: "Principal Sponsors",
        intro: "We kindly ask our Ninangs and Ninongs to dress in elegant and formal attire as they celebrate this special day with us.",
        gentlemen: "Ninong — Black Suit and Tie",
        ladies: "Ninang — Silver/Gray Long Gown",
        colors: ["#1A1A1A", "#A9A9B0", "#C9C9CF"],
        image: "/images/details/sponsors.webp",
        hidden: false,
      },
      {
        title: "Guests",
        gentlemen: "Semi formal / formal attire in our color shades",
        ladies: "Semi formal / formal attire in our color shades",
        colors: ["#555F7D", "#87A5CD", "#91A5B9", "#AF827D", "#F0E1E1"],
        note: "No shades of white, please.",
        image: "",
        hidden: false,
      },
    ] as DressGroup[],
  },

  // Personal letter shown when the link has ?to=<slug> (slug = full name, lowercased, dashes).
  // See /invites for every guest's personal link. The Entourage section is built from the invites
  // (role → group) and shows only Approved people.
  letter: {
    lines: [
      "Yes, you read that right!",
      "As we count down the days to saying “I do,” we keep thinking about the people who have loved us, guided us and cheered us on — the ones we want closest to us when that moment comes.",
      "You are one of them.",
    ],
    // a short paragraph for each kind of role, shown just before the question ({nickname} works here too)
    notes: {
      sponsors: "Our day would not be complete without you walking down the aisle with us.",
      honor: "You have been there through every chapter of our story. There is no one we would rather have standing right beside us when we say “I do.”",
      squad: "You have filled our lives with laughter, support and so many memories. Our day would not be complete without you walking down the aisle with us.",
      little: "We have a very special job for you on our wedding day, and we can’t wait to see you walk down the aisle!",
      special: "You hold a special place in our hearts, and we would be honored to have you play a part in our ceremony.",
    },
    signoff: "With love,",
    // message the dashboard pre-fills when you share someone's link. {nickname} {name} {role} {couple} {link}
    shareMessage:
      "Hi {nickname}! 💌\n\n{couple} have a special question for you. Open your personal invitation here:\n{link}",
  },
  // Roles you add in the dashboard (Personal Invites → Roles), each with its own heading in the Entourage.
  // label = heading on the site, ask = the "Will you be …?" text. e.g. { label: "Candle Sponsors", ask: "our candle sponsor" }
  customRoles: [] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames
  entourageFamilies: "", // TODO: the two families' surnames, e.g. "Santos – Cruz"
  // No names in the code: every invite (and so the whole Entourage) comes from the "Invites" tab
  // of the Google Sheet, loaded through the Apps Script web app (see lib/content.ts).
  invites: [] as Invite[],

  invitation:
    "We invite you to join us as we receive the blessing of God on our marriage and share the joy of this beautiful beginning of our life together.",

  rsvp: {
    deadline: "January 3, 2027", // TODO: confirm RSVP deadline with the couple
    // "A note on guests"
    message:
      "We can’t wait to celebrate with you! Please note that we are unable to extend invitations beyond those listed due to limited seating. Thank you for understanding!",
    maxGuests: 2,
    // "input": guests type their own name. "search": guests find their name in the guest list below
    // (encoded in the dashboard) and confirm pax, phone number and message. The list never reaches the browser.
    mode: "input" as RsvpMode,
    guestList: [] as GuestEntry[],
    // wishes wall below the RSVP: guests' messages, newest first
    showWishes: true,
    hiddenWishes: [] as string[], // submittedAt of messages hidden from the dashboard
  },

  // Reception seating, set in the dashboard (RSVP Responses). Guests look themselves up at /table
  // (the QR code at the venue door). Keyed by the guest's name, slugified, so a re-sent RSVP keeps its table.
  seating: {
    tables: {} as Record<string, string>,
    note: "Our ushers will be happy to help you find your seat.",
  },

  // "Gentle Reminders": a row of small photos, then short titled notes. Add, edit and reorder them in the dashboard (Reminders).
  reminders: {
    title: "Gentle Reminders",
    intro: "A few thoughtful notes to help everyone enjoy our celebration.",
    photos: [
      "/images/portrait/couples%20(5).webp", "/images/portrait/couples%20(7).webp",
      "/images/portrait/couples%20(9).webp", "/images/portrait/couples%20(12).webp",
    ] as string[],
    items: [
      { title: "Arrival", text: "Please arrive at least 30 minutes early so you can find your seat and settle in before the ceremony begins. Thank you for being on time." },
      { title: "Dress Code", text: "Kindly dress in our wedding palette — you’ll find the details in the Dress Code section above." },
      { title: "Unplugged Ceremony", text: "Please keep your phones on silent and enjoy the moment with us. Our photographers will capture everything — kindly don’t step into the aisle or use flash." },
      { title: "Seating", text: "Our seats are limited and reserved for the guests named on your invitation. We kindly ask that you don’t bring additional guests." },
      { title: "Stay for the Celebration", text: "We’d love for you to stay until the newlyweds’ grand exit — the best moments are still to come." },
    ] as { title: string; text: string }[],
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for being part of our special day and for celebrating this beautiful milestone with us. Your presence and love mean so much to us and are truly the greatest gifts we could ask for.",
  },

  gifts: {
    intro:
      "With all that we have, we’ve been truly blessed.\nYour presence and prayers are all that we request.\nBut if you desire to give nonetheless,\na monetary gift would help us build our future together.",
    // TODO: replace with the couple's real accounts and QR images
    accounts: [
      { bank: "Bank", accountName: "To follow", accountNumber: "To follow", qr: "" },
      { bank: "GCash", accountName: "To follow", accountNumber: "To follow", qr: "" },
    ],
  },

  // Wedding playlist: a few favourite songs (YouTube links). Playing one pauses the background song; pausing or
  // stopping the playlist lets the background song carry on. The section hides itself until a valid link is added.
  playlist: {
    intro: "A few of the songs that carried us here. Press play — the background music will wait for you.",
    songs: [] as { title: string; artist: string; url: string }[],
  },

  // Snap & Share: page QR, share buttons and guest photo uploads (saved privately to a "Guest Photos" Drive folder).
  // albumUrl (optional): a shared album link (Google Photos / Drive) shown as "Open the shared album".
  // Snap & Share section. Each part can be switched off in the dashboard (Photos & Video → Snap & Share).
  snap: {
    eyebrow: "Snap & Share",
    title: "Capture the Moments",
    intro: "Scan to open our invitation, share it with family and friends, and send us the photos you take on our day.",
    albumUrl: "",
    scan: true, // QR code + "Save QR"
    share: false, // "II · Share the Invitation": share buttons, copy link, hashtag (hidden)
    uploads: true, // guests send their photos
  },

  // "Shared Moments": photos guests sent from Snap & Share, shown on the site (dashboard → Snap & Share).
  // The section appears on its own as soon as there is a guest photo to show (and stays away while there is none).
  moments: {
    enabled: true, // false = never on the site
    approval: false, // true = only photos marked "Show" appear; false = every upload appears unless marked "Hide"
    eyebrow: "From our guests",
    title: "Shared Moments",
    intro: "Our day through your eyes — thank you for every photo you sent us.",
    count: "{n} photos shared", // the little badge under the intro ({n} = number of photos; empty = hidden)
    byLabel: "Shared by", // above the guest's name on each print (empty = just the name)
    cta: "Share your photos", // button under the wall, to Snap & Share's upload (empty = no button)
  },

  // Page layout: order of the sections between the hero and the footer, and which are switched off.
  layout: {
    order: [...DEFAULT_ORDER] as string[],
    hidden: [] as string[],
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Fonts & colours (dashboard → Fonts & Colors). Empty = the original design. See lib/theme.ts.
  theme: {
    fonts: { display: "", body: "", script: "" } as Partial<Record<FontRole, string>>,
    customFonts: [] as CustomFont[],
    colors: {} as Record<string, string>,
    sizes: {} as Sizes, // text sizes per part of the site, in % (Fonts & Colors → Text sizes)
  },

  // Opening screen (the envelope). Dashboard → Opening. Names, date, time and venue come from the other tabs.
  opening: {
    eyebrow: "Together with their families",
    hint: "Tap the seal to open",
    invited: "You are invited",
    to: "to the wedding of",
    showTime: true,
    showVenue: true,
    // lower part of the card (seen while it is drawn out, and when it pops up on "View Invitation")
    cardNote: "Reception to follow",
    showReception: true,
    cardClosing: "We can't wait to celebrate with you",
    showHashtag: true,
    button: "View Invitation",
    countdown: true,
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "2027"] as string[],
    bouquet: "/decoration/hydrangea-corner.webp", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    dust: true, // floating golden specks
    colors: {} as Record<string, string>, // envelope / liner / seal colours, see lib/opening.ts ({} = original)
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      savedate: { m: "/images/savedate-m.webp", d: "/images/savedate-d.webp" },
      ceremony: { d: "/images/ceremony-d.webp" },
      reception: { d: "/images/reception-d.webp" },
      stay: { m: "/images/portrait/couples%20(3).webp", d: "/images/landscape/couples%20(3).webp" },
      dresscode: { m: "/images/portrait/couples%20(10).webp", d: "/images/portrait/couples%20(10).webp" },
      entourage: { m: "/images/portrait/couples%20(6).webp", d: "/images/portrait/couples%20(6).webp" },
      rsvp: { m: "/images/rsvp-m.webp", d: "/images/rsvp-d.webp" },
      thanks: { m: "/images/thanks-m.webp", d: "/images/thanks-d.webp" },
      card: { d: "/images/landscape/couples%20(24).webp" },
      // photos fanned out of the envelope, either side of the card (opening screen)
      envLeft: { m: "/images/portrait/couples%20(12).webp" },
      envRight: { m: "/images/portrait/couples%20(14).webp" },
      envCenter: { m: "/images/portrait/couples%20(17).webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: [
      "/images/portrait/couples%20(15).webp",
      "/images/portrait/couples%20(14).webp",
      "/images/portrait/couples%20(5).webp",
    ] as string[],
    gallery: [
      "/images/g1-m.webp", "/images/g2-d.webp", "/images/g3-m.webp", "/images/g4-d.webp",
      "/images/g5-m.webp", "/images/g6-d.webp", "/images/g7-m.webp", "/images/g8-d.webp",
      "/images/g9-m.webp", "/images/g10-d.webp", "/images/g11-m.webp", "/images/g12-d.webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/portrait/couples%20(11).webp", d: "/images/hero-d.webp" },
      { m: "/images/g1-m.webp", d: "/images/g2-d.webp" },
      { m: "/images/g3-m.webp", d: "/images/g4-d.webp" },
      { m: "/images/portrait/couples%20(16).webp", d: "/images/g6-d.webp" },
      { m: "/images/g7-m.webp", d: "/images/g8-d.webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: Array.from({ length: 12 }, (_, i) => `/images/c${i + 1}.webp`) as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
/** A recommended place to stay (Where to Stay section). */
export type Hotel = { name: string; address: string; mapUrl: string; note?: string; images: string[]; hidden?: boolean };
/** One dropdown in the Dress Code section (Principal Sponsors, Guests, …). */
export type DressGroup = { title: string; intro?: string; gentlemen: string; ladies: string; colors: string[]; note?: string; image?: string; hidden?: boolean };
export type StoryChapter = { when: string; title: string; text: string; image: string; side?: "auto" | "left" | "right" };
/** Which side a chapter's photo sits on: alternating, unless the chapter sets it. */
export const photoSide = (c: StoryChapter, i: number): "left" | "right" =>
  c.side === "left" || c.side === "right" ? c.side : i % 2 ? "right" : "left";
export type RsvpMode = "input" | "search";
/** A name the couple encoded for the RSVP search, with the number of seats reserved for them. */
export type GuestEntry = { name: string; pax: number };
export type InviteStatus = "pending" | "approved" | "declined";
export type CustomRole = { label: string; ask: string };
export type Invite = { name: string; nickname: string; role: string; status?: InviteStatus; respondedAt?: string };
export const photoSlotInfo = {
  hero: "Hero (top of the page)",
  savedate: "Save the Date background",
  ceremony: "Ceremony venue",
  reception: "Reception venue",
  stay: "Where to Stay banner",
  dresscode: "Dress Code banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  card: "Invitation card (inside the envelope)",
  envLeft: "Envelope photo — left of the card",
  envRight: "Envelope photo — right of the card",
  envCenter: "Envelope photo — center, in front",
} as const;
export type PhotoSlotKey = keyof typeof photoSlotInfo;

export type Wedding = typeof defaultWedding;

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function findInvite(w: Wedding, slug: string | null) {
  if (!slug) return undefined;
  return w.invites.find((i) => slugify(i.name) === slugify(slug));
}

/** Content for the browser: the RSVP guest list stays on the server (guests search it through /api/rsvp). */
export const forClient = <T extends Wedding>(w: T): T => ({ ...w, rsvp: { ...w.rsvp, guestList: [] } });

/** Changes made in code that must replace what the dashboard saved earlier. The dashboard's next save stores
 *  the result (with the new contentVersion), so each step runs only until then.
 *  v2: new dress code (palette, attire images and text) and Snap & Share without the "Share" part.
 *  v3: the Entourage banner photo. v4: the What to Wear banner photo. Call this after saved photo slots are applied. */
export function upgradeContent(w: Wedding, saved: unknown): Wedding {
  const v = Number((saved as { contentVersion?: unknown } | null)?.contentVersion ?? 0);
  let out = w;
  if (v < 2) {
    const d = defaultWedding.dressCode;
    out = {
      ...out,
      motif: defaultWedding.motif,
      dressCode: { ...out.dressCode, guideImage: d.guideImage, showGuide: true, intro: d.intro, groups: d.groups },
      snap: { ...out.snap, share: false },
    };
  }
  const slot = (k: keyof Wedding["photos"]["slots"]) =>
    (out = { ...out, photos: { ...out.photos, slots: { ...out.photos.slots, [k]: { ...defaultWedding.photos.slots[k] } } } });
  if (v < 3) slot("entourage");
  if (v < 4) slot("dresscode");
  return { ...out, contentVersion: defaultWedding.contentVersion };
}

// Saved content wins; objects merge key by key so fields added later still get their defaults.
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (base && typeof base === "object") {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? mergeContent(out[k], v) : v;
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? base : saved) as T;
}
