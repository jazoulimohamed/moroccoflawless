import { IMAGES } from "@/lib/images";

/**
 * Logo component that crops the empty margins from the source image
 * (1600x800 with cream background and large padding — content is at
 * x=240-1348, y=240-544, a ~3.64:1 ratio) by wrapping it in a tight
 * container with overflow hidden and object-fit cover.
 *
 * - variant="header": uses mix-blend-multiply to blend the cream
 *   background seamlessly on the cream/white header background.
 * - variant="footer": sits on a light rounded plate so it reads
 *   cleanly against the dark footer.
 */
export function Logo({
  variant = "header",
  className = "",
}: {
  variant?: "header" | "footer";
  className?: string;
}) {
  if (variant === "footer") {
    return (
      <div className={`inline-block bg-white/95 rounded-xl p-2 shadow-sm ${className}`}>
        <div className="overflow-hidden h-9 sm:h-11" style={{ aspectRatio: "3.64 / 1" }}>
          <img
            src={IMAGES.logo}
            alt="Morocco Flawless Travel"
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden shrink-0 h-[72px] sm:h-[84px] ${className}`}
      style={{ aspectRatio: "3.64 / 1" }}
    >
      <img
        src={IMAGES.logo}
        alt="Morocco Flawless Travel — Luxury Private Tours"
        width={364}
        height={100}
        fetchPriority="high"
        className="w-full h-full object-cover object-center mix-blend-multiply"
      />
    </div>
  );
}
