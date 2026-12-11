import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MapPin, ArrowLeft, Star, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICE_AREAS_DATA, TOURS_DATA } from "@/lib/data";

export const Route = createFileRoute("/service-areas/$slug")({
  loader: ({ params }) => {
    const area = SERVICE_AREAS_DATA.find((a) => a.slug === params.slug);
    if (!area) {
      throw notFound();
    }
    return { area };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.area) {
      return { meta: [{ title: "Destination Not Found | Morocco Flawless" }] };
    }
    return {
      meta: [
        { title: `${loaderData.area.name} Tours & Travel Guide | Morocco Flawless` },
        { name: "description", content: loaderData.area.description.slice(0, 150) },
        { property: "og:title", content: loaderData.area.name },
        { property: "og:description", content: loaderData.area.description.slice(0, 150) },
        { property: "og:image", content: loaderData.area.heroImage },
      ],
    };
  },
  component: IndividualServiceAreaPage,
});

function IndividualServiceAreaPage() {
  const { area } = Route.useLoaderData();

  // Related tours
  const relatedTours = TOURS_DATA.filter(
    (t) =>
      t.departureCity.toLowerCase() === area.slug.toLowerCase() ||
      area.popularTours.includes(t.slug),
  );

  return (
    <div className="space-y-12 pb-16">
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[350px] flex items-end bg-primary text-primary-foreground">
        <img
          src={area.heroImage}
          alt={area.name}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pb-10 w-full space-y-3">
          <Link
            to="/service-areas"
            className="inline-flex items-center gap-2 text-xs font-semibold text-accent hover:underline mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Service Areas
          </Link>
          <span className="text-xs uppercase font-bold text-accent tracking-widest block">
            {area.region} Region
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-foreground">{area.name}</h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl font-light">
            {area.tagline}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Description & Attractions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              About {area.name} & Local Experiences
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {area.description}
            </p>

            <div className="bg-card p-6 rounded-2xl border border-border/60 space-y-4">
              <h3 className="font-serif text-lg font-bold text-foreground">
                Must-Visit Attractions in {area.name}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {area.topAttractions.map((att, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-xs font-semibold text-foreground"
                  >
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                    <span>{att}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 bg-secondary/30 p-6 rounded-2xl border border-border/60 space-y-4">
            <h3 className="font-serif text-lg font-bold text-foreground">
              Why Book {area.name} Local Tours With Us
            </h3>
            <ul className="space-y-3 text-xs text-muted-foreground">
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>
                  Door-to-door luxury transfers from any hotel, riad, or airport in {area.name}.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>Licensed local historian guides born and raised in {area.name}.</span>
              </li>
            </ul>
            <Button
              asChild
              className="w-full bg-accent text-accent-foreground rounded-xl font-bold text-xs"
            >
              <Link to="/custom-trip">Design Custom Trip from {area.name}</Link>
            </Button>
          </div>
        </div>

        {/* Regional Tours */}
        <div className="space-y-6">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Featured Expeditions Starting in or Visiting {area.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedTours.map((tour) => (
              <div
                key={tour.id}
                className="bg-card rounded-2xl border border-border/60 overflow-hidden shadow-sm hover:shadow-lg transition-all p-5 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-accent uppercase tracking-wider">
                    {tour.durationDays} Days Private Tour
                  </span>
                  <h3 className="font-serif text-lg font-bold text-foreground">{tour.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{tour.overview}</p>
                </div>
                <div className="pt-3 border-t border-border/50 flex items-center justify-between">
                  <span className="font-bold text-sm text-foreground">
                    {tour.priceUSD ? `$${tour.priceUSD}` : "Personalized Quote"}
                  </span>
                  <Button
                    asChild
                    size="sm"
                    className="bg-primary text-primary-foreground rounded-full text-xs"
                  >
                    <Link to="/services/$slug" params={{ slug: tour.slug }}>
                      View Tour
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
