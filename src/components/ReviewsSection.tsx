import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, BadgeCheck, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const TOURRADAR_URL = "https://www.tourradar.com/o/morocco-flawless-travels";
const TRIPADVISOR_URL =
  "https://www.tripadvisor.com/Attraction_Review-g293734-d26492983-Reviews-Morocco_Flawless_Travels-Marrakech_Marrakech_Safi.html";

// TourRadar brand color (teal-blue)
const TOURRADAR_BRAND = "#00A6A6";

type Review = {
  name: string;
  rating: number;
  tour: string;
  date: string;
  avatar?: string;
  quote: string;
};

const REVIEWS: Review[] = [
  {
    name: "Claudio",
    rating: 5,
    tour: "15-Day Morocco Private Guided Tour from Casablanca",
    date: "August 2026",
    quote:
      "Our vacation in Morocco was, without question, one of the finest travel experiences we have had in many years. It exceeded our expectations in every possible way. Our guide, Noureddine, handled every aspect of the trip with remarkable professionalism, patience, and genuine care. If you are looking for an authentic, seamless, and first-class Moroccan experience, I cannot recommend Noureddine highly enough.",
  },
  {
    name: "Anca",
    rating: 4.8,
    tour: "Morocco Fully Guided 10 Day Private Tour from Casablanca",
    date: "October 2026",
    quote:
      "Our trip to Morocco was absolutely wonderful, thanks to the excellent organization by the agency and outstanding support from our driver. From the very beginning, communication with Noureddine was clear and professional, making the planning process stress free. I highly recommend this agency for anyone planning a trip to Morocco. Their professionalism, attention to detail and caring team made our journey unforgettable.",
  },
  {
    name: "Sorin",
    rating: 5,
    tour: "Morocco Fully Guided 10 Day Private Tour from Casablanca",
    date: "October 2026",
    quote:
      "Our 10-day tour of Morocco exceeded all expectations. The itinerary was well planned and offered a fantastic mix of history, culture, landscapes, and local experiences. Our guide/driver Soufiane was knowledgeable, friendly, and always willing to share insights into Moroccan history, culture, and daily life.",
  },
  {
    name: "Nikolina",
    rating: 5,
    tour: "Discover Morocco in 12 Days",
    date: "October 2026",
    avatar: "https://cdn.tourradar.com/s3/traveller/100x100/1401831_WpsfhiUE.png",
    quote:
      "We had a great time on our trip through Morocco! Everything was superbly organized, and the food was fantastic everywhere we went. Noureddine was wonderful — he drove us safely everywhere, and we had many interesting conversations. We highly recommend this trip!",
  },
  {
    name: "Susan",
    rating: 5,
    tour: "6 Days Express Morocco Private Tour From Casablanca",
    date: "June 2026",
    quote:
      "You could possibly do better than Noureddine but I doubt it. He is excellent, fantastic, wonderful, accommodating, knowledgeable, helpful. He and his colleagues made Morocco come alive for us.",
  },
  {
    name: "Rafail",
    rating: 5,
    tour: "Best of Morocco 17-Day Luxury Private Guided Tour",
    date: "October 2026",
    quote:
      "Our trip was made even more enjoyable thanks to Noureddine. He was very helpful, knowledgeable, and patient, and he made traveling between the different destinations easy and relaxing. The vehicle was comfortable and clean, and everything was well organized.",
  },
  {
    name: "Bart",
    rating: 5,
    tour: "8 Days Discover Morocco Tour From Casablanca To Marrakech",
    date: "July 2026",
    avatar: "https://cdn.tourradar.com/s3/traveller/100x100/1277556_iw4UWu6v.jpg",
    quote:
      "Had an amazing tour of Morocco. So many beautiful places to see. The van was comfortable and the riads were air conditioned. Who does not love a camel ride?!",
  },
];

function Stars({ rating, showText = false }: { rating: number; showText?: boolean }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => {
          const isFull = i < Math.floor(rating);
          const isPartial = i === Math.floor(rating) && rating % 1 > 0;
          return (
            <Star
              key={i}
              className={`w-4 h-4 text-accent ${isFull ? "fill-accent" : ""}`}
              style={
                isPartial
                  ? { fill: "var(--color-accent)", opacity: 0.8 }
                  : isFull
                    ? {}
                    : { opacity: 0.25 }
              }
            />
          );
        })}
      </div>
      {showText && (
        <span className="text-xs font-bold text-foreground tabular-nums">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}

function Avatar({ name, photo }: { name: string; photo?: string | undefined }) {
  if (photo) {
    return (
      <img
        src={photo}
        alt={name}
        className="w-10 h-10 rounded-full object-cover shrink-0"
        width={40}
        height={40}
        loading="lazy"
      />
    );
  }
  return (
    <div className="w-10 h-10 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold text-sm shrink-0">
      {name.charAt(0)}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const [expanded, setExpanded] = useState(false);
  const needsToggle = review.quote.length > 220;

  return (
    <a
      href={TOURRADAR_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="block h-full bg-card rounded-2xl border border-border/60 p-6 shadow-sm hover:shadow-lg hover:border-accent/40 transition-all duration-300 flex flex-col"
    >
      <div className="flex items-center justify-between mb-3">
        <Stars rating={review.rating} showText />
        <span
          className="inline-flex items-center gap-1 text-[10px] font-semibold text-white px-2 py-1 rounded-full"
          style={{ backgroundColor: TOURRADAR_BRAND }}
        >
          <BadgeCheck className="w-3.5 h-3.5 text-white" />
          Verified on TourRadar
        </span>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <Avatar name={review.name} photo={review.avatar} />
        <div className="min-w-0">
          <p className="font-bold text-sm text-foreground truncate">{review.name}</p>
          <p className="text-xs text-muted-foreground">{review.date}</p>
        </div>
      </div>

      <p className="text-xs font-medium text-accent mb-2 line-clamp-1">{review.tour}</p>

      <p
        className={`text-sm text-muted-foreground leading-relaxed flex-1 ${
          expanded ? "" : "line-clamp-5"
        }`}
      >
        &ldquo;{review.quote}&rdquo;
      </p>

      {needsToggle && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setExpanded((v) => !v);
          }}
          className="text-xs font-semibold text-accent hover:underline mt-2 self-start cursor-pointer"
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      )}

      <div className="flex items-center gap-1 text-[11px] text-muted-foreground mt-3 pt-3 border-t border-border/40">
        <ExternalLink className="w-3 h-3" />
        <span>View on TourRadar</span>
      </div>
    </a>
  );
}

export function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(3);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  useEffect(() => {
    let ticking = false;
    const updatePerView = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const w = window.innerWidth;
        if (w < 640) setPerView(1);
        else if (w < 1024) setPerView(2);
        else setPerView(3);
        ticking = false;
      });
    };
    updatePerView();
    window.addEventListener("resize", updatePerView, { passive: true });
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  const maxIndex = Math.max(0, REVIEWS.length - perView);
  const clamped = Math.min(index, maxIndex);

  const next = useCallback(() => setIndex((i) => Math.min(i + 1, maxIndex)), [maxIndex]);
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - (e.changedTouches[0]?.clientX ?? touchStart);
    if (diff > 50) next();
    if (diff < -50) prev();
    setTouchStart(null);
  };

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Trusted by Travelers Worldwide
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            What Our Travelers Say
          </h2>
        </div>

        {/* Rating summary row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
          <div className="inline-flex items-center gap-3 bg-card border border-border/60 rounded-2xl px-5 py-3 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-foreground">TourRadar</span>
              <Stars rating={5} />
            </div>
            <span className="text-sm text-muted-foreground">
              <strong className="text-foreground">5.0</strong> / 5 from 130 reviews
            </span>
          </div>
          <div className="inline-flex items-center gap-3 bg-card border border-border/60 rounded-2xl px-5 py-3 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-foreground">TripAdvisor</span>
              <Stars rating={5} />
            </div>
            <span className="text-sm text-muted-foreground">
              <strong className="text-foreground">5.0</strong> / 5 Travelers&rsquo; Choice
            </span>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${clamped * (100 / perView)}%)` }}
            >
              {REVIEWS.map((review) => (
                <div
                  key={review.name + review.tour}
                  className="shrink-0 px-2 sm:px-3"
                  style={{ width: `${100 / perView}%` }}
                >
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>

          {/* Arrow controls */}
          {maxIndex > 0 && (
            <div className="flex items-center justify-center gap-3 mt-6">
              <button
                onClick={prev}
                disabled={clamped === 0}
                aria-label="Previous reviews"
                className="w-11 h-11 rounded-full border border-border/60 bg-card flex items-center justify-center text-foreground hover:bg-secondary hover:border-accent/40 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                disabled={clamped >= maxIndex}
                aria-label="Next reviews"
                className="w-11 h-11 rounded-full border border-border/60 bg-card flex items-center justify-center text-foreground hover:bg-secondary hover:border-accent/40 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            asChild
            className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-6 h-12"
          >
            <a href={TOURRADAR_URL} target="_blank" rel="noopener noreferrer">
              Read More Reviews on TourRadar
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-full border-primary/20 font-semibold px-6 h-12"
          >
            <a href={TRIPADVISOR_URL} target="_blank" rel="noopener noreferrer">
              Read Reviews on TripAdvisor
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
