import { Link } from "@tanstack/react-router";
import { Sparkles, MapPinned, SlidersHorizontal, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";

const STEPS = [
  {
    icon: Sparkles,
    title: "Share Your Travel Dreams",
    description:
      "Tell us about your ideal Morocco trip. Share your travel dates, interests, preferences, and ideas through our trip request form.",
  },
  {
    icon: MapPinned,
    title: "Receive Your Custom Itinerary",
    description:
      "Our experienced travel team will carefully design a personalized itinerary based on your interests, travel style, and budget.",
  },
  {
    icon: SlidersHorizontal,
    title: "Customize & Book",
    description:
      "Review your itinerary and let us know if you'd like any changes. We'll refine the details until everything is just right. Once you're happy with your trip, simply confirm your booking.",
  },
  {
    icon: Plane,
    title: "Travel With Confidence & Peace of Mind",
    description:
      "We'll take care of the details, including accommodations, transportation, local guides, activities, and logistics. Throughout your journey, our team will be available with 24/7 in-country support, so you can relax and enjoy Morocco.",
  },
];

export function HowFlawlessWorks({ withCta = true }: { withCta?: boolean }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          How Flawless Works
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Your Private Morocco Journey in Four Simple Steps
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          From your first idea to your final farewell, we handle every detail so you can travel with
          confidence and peace of mind.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className="bg-card p-7 rounded-2xl border border-border/60 hover:shadow-lg transition-all space-y-4 relative"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="font-serif text-3xl font-bold text-accent/30">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground leading-snug">
                {step.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          );
        })}
      </div>

      {withCta && (
        <div className="text-center pt-2">
          <Button
            asChild
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-bold px-8 shadow-lg"
          >
            <Link to="/custom-trip">
              <Sparkles className="w-5 h-5 mr-2" />
              Plan My Trip
            </Link>
          </Button>
        </div>
      )}
    </section>
  );
}
