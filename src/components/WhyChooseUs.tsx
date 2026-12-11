import { Users, Car, Compass, BadgePercent, ShieldCheck, Sparkles } from "lucide-react";

const BENEFITS = [
  {
    icon: Users,
    title: "Local Tour Designers",
    description:
      "Work directly with a dedicated local expert to create a fully personalized itinerary based on your interests, preferences, and travel style.",
  },
  {
    icon: Car,
    title: "Expert Driver-Guides",
    description:
      "Travel with professional, knowledgeable multilingual driver-guides in modern, comfortable vehicles, ensuring a smooth and enjoyable journey across Morocco.",
  },
  {
    icon: Compass,
    title: "Authentic Local Experiences",
    description:
      "Discover the real Morocco through experiences designed by locals. Immerse yourself in Moroccan culture, meet local people, and explore places beyond the usual tourist routes.",
  },
  {
    icon: BadgePercent,
    title: "Direct Local Pricing",
    description:
      "Book directly with a local tour operator — no unnecessary middlemen, no hidden fees, and competitive prices with excellent value.",
  },
  {
    icon: ShieldCheck,
    title: "Trust and Confidence",
    description:
      "Book your trip with confidence, with secure and flexible payment options and 24/7 customer support throughout your journey.",
  },
  {
    icon: Sparkles,
    title: "Personalised Moroccan Experiences",
    description:
      "We are praised for our personalised service, knowledgeable guides, meticulous attention to detail, and our ability to create truly memorable Moroccan experiences, thoughtfully tailored to each traveller.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-secondary/40 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Why Travel With Us
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            Travel Should Be Designed Around You
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            We create private and tailor-made tours in Morocco, designed around your interests,
            preferred pace, and travel style. No fixed formulas or one-size-fits-all itineraries —
            every journey is carefully planned to give you the right balance of comfort,
            flexibility, local expertise, and authentic Moroccan experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="bg-card p-7 rounded-2xl border border-border/60 hover:shadow-lg transition-all space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-serif text-sm font-bold text-accent/40">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground">{benefit.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
