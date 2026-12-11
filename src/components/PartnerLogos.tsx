const TOURRADAR_URL = "https://www.tourradar.com/o/morocco-flawless-travels";
const TRIPADVISOR_URL =
  "https://www.tripadvisor.com/Attraction_Review-g293734-d26492983-Reviews-Morocco_Flawless_Travels-Marrakech_Marrakech_Safi.html";

// High-resolution original partner banner (1600x533) with all 7 official logos in original brand colors
const PARTNER_IMG =
  "https://vibe.filesafe.space/1789009789805819909/attachments/5c1dbc17-946f-4f37-a3a5-97779022ebe8.jpg";

const IMG_W = 1600;
const IMG_H = 533;

type Partner = {
  name: string;
  url?: string;
  // Exact bounding box of the logo within the 1600x533 banner
  x: number;
  y: number;
  w: number;
  h: number;
  // Target display height (in px) to ensure optical balance across logos without stretching
  displayHeight: number;
};

// All 7 official partner logos in their authentic brand colors, with pixel-perfect aspect ratios
// 1. TourRadar (blue)
// 2. Tripadvisor (green owl + black wordmark)
// 3. Viator (green wordmark)
// 4. Klook (orange icon + wordmark)
// 5. Tourhub (blue icon + wordmark)
// 6. Travelstride (navy wordmark)
// 7. GetYourGuide (red-orange icon + wordmark)
const PARTNERS: Partner[] = [
  {
    name: "TourRadar",
    url: TOURRADAR_URL,
    x: 47,
    y: 127,
    w: 326,
    h: 58,
    displayHeight: 24,
  },
  {
    name: "Tripadvisor",
    url: TRIPADVISOR_URL,
    x: 410,
    y: 110,
    w: 401,
    h: 102,
    displayHeight: 30,
  },
  {
    name: "Viator",
    x: 1013,
    y: 304,
    w: 364,
    h: 92,
    displayHeight: 26,
  },
  {
    name: "Klook",
    x: 1217,
    y: 105,
    w: 341,
    h: 116,
    displayHeight: 28,
  },
  {
    name: "Tourhub",
    x: 869,
    y: 128,
    w: 294,
    h: 64,
    displayHeight: 24,
  },
  {
    name: "Travelstride",
    x: 168,
    y: 312,
    w: 429,
    h: 97,
    displayHeight: 24,
  },
  {
    name: "GetYourGuide",
    x: 703,
    y: 269,
    w: 201,
    h: 160,
    displayHeight: 34,
  },
];

function PartnerTile({ partner }: { partner: Partner }) {
  // Tile dimensions: clean white badge with generous inner padding
  const maxContentW = 120; // max inner width in px
  const maxContentH = 34; // max inner height in px

  // Scale factor to contain the logo inside maxContentW x maxContentH without any distortion or stretching
  const scale = Math.min(
    maxContentW / partner.w,
    maxContentH / partner.h,
    partner.displayHeight / partner.h,
  );
  const displayW = Math.round(partner.w * scale);
  const displayH = Math.round(partner.h * scale);

  // Background percentage mapping:
  // When showing sub-rect (x, y, w, h) of (IMG_W, IMG_H):
  // backgroundSize must be (IMG_W / w * 100)% (IMG_H / h * 100)%
  // backgroundPosition percentage formula:
  // pos% = x / (IMG_W - w) * 100%
  const posXPercent = (partner.x / (IMG_W - partner.w)) * 100;
  const posYPercent = (partner.y / (IMG_H - partner.h)) * 100;

  const bgWPercent = (IMG_W / partner.w) * 100;
  const bgHPercent = (IMG_H / partner.h) * 100;

  return (
    <div className="shrink-0 h-16 sm:h-18 w-[140px] sm:w-[160px] px-4 mx-2 sm:mx-2.5 flex items-center justify-center rounded-2xl border border-accent/20 bg-white shadow-xs hover:shadow-md transition-all duration-300 hover:border-accent/60 hover:-translate-y-0.5">
      <div
        className="relative overflow-hidden select-none"
        style={{
          width: `${displayW}px`,
          height: `${displayH}px`,
          backgroundImage: `url(${PARTNER_IMG})`,
          backgroundSize: `${bgWPercent}% ${bgHPercent}%`,
          backgroundPosition: `${posXPercent}% ${posYPercent}%`,
          backgroundRepeat: "no-repeat",
        }}
        role="img"
        aria-label={partner.name}
      />
    </div>
  );
}

export function PartnerLogos() {
  // Duplicate array 2x for a seamless infinite marquee scroll
  const loop = [...PARTNERS, ...PARTNERS];

  return (
    <div className="relative w-full overflow-hidden py-3">
      {/* Edge gradient fade masks for seamless horizontal transition */}
      <div className="absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-background to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-background to-transparent pointer-events-none" />

      <div className="flex w-max animate-partner-marquee items-center">
        {loop.map((partner, i) => {
          const tile = <PartnerTile partner={partner} />;

          if (partner.url) {
            return (
              <a
                key={`${partner.name}-${i}`}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${partner.name} — View reviews`}
                className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl"
              >
                {tile}
              </a>
            );
          }
          return (
            <div key={`${partner.name}-${i}`} aria-label={partner.name}>
              {tile}
            </div>
          );
        })}
      </div>
    </div>
  );
}
