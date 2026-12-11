import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  Compass,
  Heart,
  Award,
  Users,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/lib/data";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Morocco Flawless Travel" },
      {
        name: "description",
        content:
          "Morocco Flawless Travel is a locally owned Moroccan tour operator headquartered in Marrakech and rooted in the Atlas Mountains, specializing in private tailor-made tours throughout Morocco.",
      },
      { property: "og:title", content: "About Us | Morocco Flawless Travel" },
      {
        property: "og:description",
        content:
          "A locally owned Marrakech tour operator crafting private, tailor-made Moroccan journeys around your interests, pace, and travel style.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: AboutPage,
});

const SERVICES = [
  "Tailor-made private Morocco tours",
  "Luxury and boutique accommodation",
  "Professional bilingual driver-guides",
  "Official local tour guides",
  "Sahara Desert experiences",
  "Private desert camps and camel trekking",
  "Cultural and culinary experiences",
  "Atlas Mountains adventures",
  "Family and small-group tours",
  "Multi-city private tours",
  "Fully customized Morocco itineraries",
];

const VALUES = [
  {
    icon: Compass,
    title: "Authenticity",
    description:
      "We create opportunities to experience Morocco's culture, landscapes, traditions, cuisine, and everyday life in a genuine way.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency",
    description:
      "We believe in clear communication, straightforward pricing, and no unnecessary surprises.",
  },
  {
    icon: Award,
    title: "Quality",
    description:
      "We carefully select our accommodations, transportation, guides, and local partners to provide a reliable and consistent standard of service.",
  },
  {
    icon: Heart,
    title: "Personalization",
    description:
      "Your trip should reflect your interests, your pace, and the way you want to travel.",
  },
  {
    icon: Users,
    title: "Responsible Tourism",
    description:
      "We encourage respectful travel and work with local businesses and communities wherever possible, helping travellers experience Morocco while contributing to the destinations they visit.",
  },
];

function AboutPage() {
  return (
    <div className="space-y-16 py-12 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Introduction */}
      <div className="text-center space-y-5 max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          Our Passion & Legacy
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
          A Locally Owned Moroccan Tour Operator
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground font-light leading-relaxed">
          Morocco Flawless Travel is a locally owned Moroccan tour operator, headquartered in
          Marrakech and rooted in the Atlas Mountains. With more than a decade of experience in
          Moroccan tourism and hospitality, we specialize in private and tailor-made tours
          throughout Morocco.
        </p>
        <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto">
          Our team brings together experienced Moroccan travel professionals, official local tour
          guides, bilingual driver-guides, modern private vehicles, and a multilingual support team.
          Together, we create journeys that are comfortable, seamless, authentic, and carefully
          looked after from beginning to end.
        </p>
        <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto">
          We design private journeys for couples, families, friends, small groups, and individual
          travellers who want to discover Morocco in a more personal and meaningful way. Our goal is
          simple: to provide exceptional service and create memorable Moroccan experiences built
          around you.
        </p>
      </div>

      {/* Main Story Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/40">
          <img
            src={IMAGES.familyAtlasMountains}
            alt="Happy family traveling through the snowy High Atlas Mountains with Morocco Flawless Travel"
            className="w-full h-[450px] object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
            <span className="text-gold text-xs font-bold uppercase tracking-widest">
              Authentic Journeys
            </span>
            <p className="font-serif text-xl font-bold">
              Private Travel Across the High Atlas & Beyond
            </p>
          </div>
        </div>

        {/* Travel Designed Around You */}
        <div className="space-y-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Travel Designed Around You
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground">
            The Most Memorable Journeys Feel Truly Your Own
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            At Morocco Flawless Travel, we believe the most memorable journeys are the ones that
            feel truly your own.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Every traveller has different interests, expectations, and ways of discovering a
            destination. That is why we take the time to understand what matters to you before
            creating your itinerary.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Whether you are looking for a luxury escape, an authentic cultural experience, a family
            adventure, a Sahara expedition, or a complete private journey through Morocco, we design
            your trip around your interests, travel style, available time, and preferred pace.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            From the moment you arrive in Morocco until your departure, we take care of the details
            so you can focus on enjoying the journey.
          </p>
          <div className="pt-2">
            <Button
              asChild
              className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-bold px-6"
            >
              <Link to="/custom-trip">Plan My Trip</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Discover Morocco Your Way */}
      <div className="bg-secondary/40 p-10 sm:p-14 rounded-3xl border border-border/60 space-y-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          Discover Morocco Your Way
        </span>
        <h2 className="font-serif text-3xl font-bold text-foreground max-w-2xl">
          A Country of Extraordinary Contrasts, in a Single Journey
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
          Morocco is a country of extraordinary contrasts. In a single journey, you can explore the
          vibrant streets of Marrakech, wander through the ancient medinas of Fes, cross the
          dramatic Atlas Mountains, discover historic kasbahs, meet local communities, relax along
          the Atlantic coast, and experience the vast landscapes of the Sahara Desert.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
          Our private Morocco tours are designed to take you beyond the standard tourist experience
          and introduce you to the places, people, traditions, and landscapes that make Morocco
          unique. Explore ancient souks and medinas, discover UNESCO World Heritage sites, walk
          through historic kasbahs, experience Moroccan cuisine, meet local families, travel through
          remote mountain landscapes, and spend an unforgettable night in the Sahara beneath a sky
          full of stars.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
          {[
            "Marrakech & Fes medinas",
            "Atlas Mountains",
            "Historic kasbahs",
            "Sahara Desert nights",
            "Atlantic coast",
            "UNESCO World Heritage sites",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 text-xs font-medium text-foreground bg-card px-4 py-2.5 rounded-xl border border-border/50"
            >
              <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Local Knowledge. Personal Service. */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
        <div className="lg:col-span-2 space-y-4 lg:sticky lg:top-28">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Local Knowledge. Personal Service.
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground">
            Genuine Local Knowledge Makes a Difference
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We are locals, and we believe that genuine local knowledge makes a difference. Our
            travel designers work closely with you from the very beginning, combining their
            knowledge of Morocco with carefully selected accommodations, trusted local partners,
            licensed guides, private transportation, and authentic experiences.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">We can arrange:</p>
        </div>

        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SERVICES.map((service) => (
              <div
                key={service}
                className="flex items-start gap-2.5 bg-card p-4 rounded-xl border border-border/60 text-xs text-foreground font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>{service}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* More Than a Tour */}
      <div className="space-y-6 max-w-3xl mx-auto text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          More Than a Tour
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
          We Don't Want You to Simply Visit Morocco. We Want You to Experience It.
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Our approach is personal, flexible, and local. We don't believe every traveller should
          follow the same itinerary. Instead, we carefully select the routes, accommodations,
          experiences, and activities that make sense for you.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Behind every journey is a team that cares about the details — from choosing the right riad
          and planning the perfect route to recommending a beautiful viewpoint or introducing you to
          a local experience you might otherwise miss.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We work directly with trusted local partners and communities across Morocco, helping you
          experience the country while supporting the people and businesses that make each
          destination special. From your first conversation with us to the moment you leave Morocco,
          our team is here to make your journey comfortable, seamless, and memorable.
        </p>
      </div>

      {/* What We Stand For — Values */}
      <div className="bg-secondary/40 p-10 sm:p-14 rounded-3xl border border-border/60 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            What We Stand For
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground">Our Core Values</h2>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            The Foundation of Every Journey
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VALUES.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="bg-card p-6 rounded-2xl border border-border/50 space-y-3"
              >
                <Icon className="w-8 h-8 text-accent" />
                <h3 className="font-serif text-lg font-bold text-foreground">{value.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Founder teaser */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/40 aspect-[4/5] max-h-[460px]">
          <img
            src={IMAGES.founderPortrait}
            alt="Noureddine, Founder of Morocco Flawless Travel, at Mount M'Goun summit in the Atlas Mountains"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gold bg-primary/80 backdrop-blur-md px-2.5 py-0.5 rounded-full inline-block">
              Founder · Noureddine
            </span>
          </div>
        </div>
        <div className="space-y-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Meet The Founder
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground">
            A Love for Morocco, Turned Into a Way of Travel
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Noureddine grew up in an Amazigh village in the Atlas Mountains and began his journey in
            tourism as a guide. Today, he leads a dedicated local team creating private and
            tailor-made tours for travelers who want to experience Morocco beyond the usual tourist
            routes.
          </p>
          <Button asChild variant="outline" className="rounded-full font-semibold">
            <Link to="/founder">
              Read Noureddine's Story
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Closing CTA */}
      <section className="text-center space-y-6">
        <div className="bg-gradient-to-r from-accent/20 via-sand to-accent/20 p-10 sm:p-14 rounded-3xl border border-accent/40 space-y-6 shadow-xl">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Let's Plan Your Morocco Journey
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-foreground max-w-2xl mx-auto">
            Your Morocco. Your Way.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Whether you already have a detailed itinerary or simply know that you want to discover
            Morocco, we are here to help turn your ideas into a private journey designed around you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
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
            <Button asChild variant="outline" size="lg" className="rounded-full border-primary/30">
              <Link to="/contact">Contact Travel Experts</Link>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground pt-2">{BRAND.name}</p>
        </div>
      </section>
    </div>
  );
}
