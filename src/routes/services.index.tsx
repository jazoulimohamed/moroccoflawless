import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Users, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TOURS_DATA } from "@/lib/data";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Morocco Private Tours from Casablanca | Luxury & Tailor-Made" },
      {
        name: "description",
        content:
          "Private Morocco tours from Casablanca — luxury tailor-made itineraries, Sahara desert expeditions, imperial cities, and High Atlas adventures for travelers from the USA and Canada.",
      },
    ],
  }),
  component: ServicesDirectoryPage,
});

function ServicesDirectoryPage() {
  return (
    <div className="py-12 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      {/* Page Title Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          Private Tours from Casablanca
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
          Morocco Private Tours & Experiences
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed">
          Every tour below starts in Casablanca — Morocco’s main international gateway for travelers
          from the USA and Canada — and is 100% private, customizable, and includes your dedicated
          driver-guide, private vehicle, and carefully selected accommodations.
        </p>
      </div>

      {/* Tours Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TOURS_DATA.map((tour) => (
          <div
            key={tour.id}
            className="bg-card rounded-2xl border border-border/60 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={tour.heroImage}
                alt={tour.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                Start: {tour.departureCity}
              </div>
              <div className="absolute bottom-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold shadow-md">
                {tour.priceUSD ? `From $${tour.priceUSD}` : "Personalized Quote"}
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {tour.durationDays} Days / {tour.durationNights || 0} Nights
                  </span>
                  <span className="flex items-center gap-1 font-medium">
                    <Users className="w-3.5 h-3.5" />
                    Up to {tour.maxGroupSize}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-foreground line-clamp-2 group-hover:text-accent transition-colors">
                  {tour.title}
                </h3>

                <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                  {tour.overview}
                </p>
              </div>

              <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                <span className="text-xs font-medium text-accent flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  100% Private
                </span>
                <Button
                  asChild
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full text-xs font-semibold"
                >
                  <Link to="/services/$slug" params={{ slug: tour.slug }}>
                    Full Details & Itinerary
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
