import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, ArrowRight, Compass } from "lucide-react";
import { SERVICE_AREAS_DATA } from "@/lib/data";

export const Route = createFileRoute("/service-areas/")({
  head: () => ({
    meta: [
      { title: "Moroccan Destinations & Regions Served | Morocco Flawless" },
      {
        name: "description",
        content:
          "Explore the cities and desert regions served by Morocco Flawless Travels: Marrakech, Casablanca, Fes, Merzouga Sahara, and Tangier.",
      },
    ],
  }),
  component: ServiceAreasDirectoryPage,
});

function ServiceAreasDirectoryPage() {
  return (
    <div className="py-12 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          Destinations Covered
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
          Morocco Regions & Service Areas
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed">
          We operate private luxury chauffeured transfers, city historic tours, and Saharan
          expeditions across every primary destination in Morocco.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICE_AREAS_DATA.map((area) => (
          <div
            key={area.id}
            className="bg-card rounded-2xl border border-border/60 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={area.heroImage}
                alt={area.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] uppercase font-bold text-gold tracking-widest">
                  {area.region}
                </span>
                <h3 className="font-serif text-2xl font-bold">{area.name}</h3>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <p className="text-xs text-muted-foreground leading-relaxed">{area.description}</p>

                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase text-accent tracking-wider block">
                    Top Highlights:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {area.topAttractions.map((att, i) => (
                      <span
                        key={i}
                        className="text-[10px] bg-secondary text-secondary-foreground px-2 py-0.5 rounded-md font-medium"
                      >
                        {att}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border/50">
                <Link
                  to="/service-areas/$slug"
                  params={{ slug: area.slug }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline"
                >
                  <span>Explore Regional Tours & Guides</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
