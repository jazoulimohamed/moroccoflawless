import { Link } from "@tanstack/react-router";
import {
  Sparkles,
  Star,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Award,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TOURS_DATA, SERVICE_AREAS_DATA, IMAGES } from "@/lib/data";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { HowFlawlessWorks } from "@/components/HowFlawlessWorks";
import { ReviewsSection } from "@/components/ReviewsSection";
import { PartnerLogos } from "@/components/PartnerLogos";
import { TheFlawlessExperience } from "@/components/TheFlawlessExperience";

export function HomePage() {
  return (
    <div className="pb-16 overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-[82vh] flex items-center justify-start text-white pt-16 pb-10 px-6 sm:px-12 lg:px-20 overflow-hidden">
        {/* Background Image Overlay with travelers in the Sahara Desert */}
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.heroSaharaTravelers}
            alt="Travelers enjoying a private guided journey in the Sahara Desert dunes with Morocco Flawless Travel"
            width={1920}
            height={1280}
            fetchPriority="high"
            className="w-full h-full object-cover object-[center_20%] sm:object-[center_25%]"
          />
          {/* Subtle gradient vignette to guarantee crisp contrast for the typography */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
        </div>

        <div className="relative z-10 max-w-2xl text-left space-y-7 animate-in fade-in zoom-in-95 duration-700">
          {/* Tagline / Subheading */}
          <div className="space-y-4">
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] text-white drop-shadow-sm">
              Luxury Private Tours in{" "}
              <span className="italic font-medium text-accent">Morocco</span>
            </h1>

            {/* Amber accent line beneath heading — subtle, fading out elegantly */}
            <div className="w-20 h-px bg-linear-to-r from-accent via-accent/60 to-transparent" />
          </div>

          <p className="text-lg sm:text-xl md:text-2xl text-white/95 font-light leading-relaxed max-w-xl font-serif">
            Go Beyond Mass Tourism and Discover Morocco through tailor-made tours crafted by local
            experts, featuring professional multilingual drivers, licensed guides, charming boutique
            riads, and unforgettable desert stays.
          </p>

          <div className="pt-2">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-bold px-9 shadow-2xl text-base sm:text-lg h-14 group transition-all duration-300"
            >
              <Link to="/custom-trip" className="inline-flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-accent-foreground group-hover:rotate-12 transition-transform" />
                <span>Plan My Trip</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          {/* Subtle trust indicators in brown-warm palette */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/20 text-xs text-white/85">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-accent fill-accent shrink-0" />
              <span>TourRadar Partner</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
              <span>100% Private</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-accent shrink-0" />
              <span>Local Driver-Guides</span>
            </div>
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-accent shrink-0" />
              <span>24/7 Local Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* THE FLAWLESS EXPERIENCE (Personal touch & Moroccan hospitality) */}
      <TheFlawlessExperience />

      {/* HOW FLAWLESS WORKS */}
      <div className="mt-10 sm:mt-14">
        <HowFlawlessWorks />
      </div>

      {/* FEATURED TOURS DIRECTORY */}
      <section className="bg-secondary/40 py-12 mt-10 sm:mt-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          {/* Intro */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">
              MOROCCO PRIVATE ITINERARIES
            </span>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Planning a trip to Morocco can feel overwhelming, with so many extraordinary
              destinations and experiences to choose from. At Morocco Flawless Travel, we make the
              planning process effortless with thoughtfully designed private tours and personalized
              itineraries tailored to your interests, travel style, and schedule.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Whether you are dreaming of a short getaway or an extended Moroccan adventure, explore
              our sample itineraries below. Every journey can be customized to include your
              preferred destinations, accommodations, experiences, and activities.
            </p>
            <div className="pt-2">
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
          </div>

          {/* Best-selling heading */}
          <div className="text-center space-y-3 max-w-3xl mx-auto pt-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
              OUR BEST-SELLING MOROCCO TOURS
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Discover our most popular Morocco private tours, from five-day escapes to two-week
              adventures. Explore Morocco's imperial cities, vibrant medinas, majestic Atlas
              Mountains, stunning coastlines, and the magic of the Sahara Desert.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Browse our itineraries for inspiration, or contact us to create a journey tailored
              exclusively to you.
            </p>
          </div>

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
                    width={400}
                    height={256}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-md text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    {tour.departureCity} Departure
                  </div>
                  <div className="absolute bottom-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold shadow-md">
                    {tour.priceUSD ? `From $${tour.priceUSD}` : "Personalized Quote"}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                      <span>
                        {tour.durationDays} Days /{" "}
                        {tour.durationNights ? `${tour.durationNights} Nights` : "Day Excursion"}
                      </span>
                      {tour.rating ? (
                        <>
                          <span>•</span>
                          <div className="flex items-center text-accent">
                            <Star className="w-3.5 h-3.5 fill-accent mr-1" />
                            <span className="font-semibold text-foreground">{tour.rating}</span>
                            <span className="text-muted-foreground ml-1">({tour.reviewCount})</span>
                          </div>
                        </>
                      ) : null}
                    </div>

                    <h3 className="font-serif text-xl font-bold text-foreground line-clamp-2 group-hover:text-accent transition-colors">
                      {tour.title}
                    </h3>

                    <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                      {tour.overview}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                    <span className="text-xs font-semibold text-accent flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      100% Guaranteed Private
                    </span>
                    <Button
                      asChild
                      size="sm"
                      className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full text-xs font-semibold"
                    >
                      <Link to="/services/$slug" params={{ slug: tour.slug }}>
                        Explore Tour
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Tours */}
          <div className="text-center pt-2">
            <Button asChild variant="outline" className="rounded-full border-primary/20">
              <Link to="/services">View All Tours ({TOURS_DATA.length})</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US — five benefits */}
      <WhyChooseUs />

      {/* CREDIBILITY & REVIEWS */}
      <div className="mt-10 sm:mt-14">
        <ReviewsSection />
      </div>

      {/* TRUSTED PARTNERS */}
      <section className="bg-secondary/40 py-12 px-4 sm:px-8 mt-10 sm:mt-14">
        <div className="max-w-6xl mx-auto text-center space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">
              Trusted Partners
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
              Book With Confidence on Leading Travel Platforms
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Morocco Flawless Travel proudly partners with leading global travel platforms to offer
              seamless bookings, trusted service, and exceptional travel experiences across Morocco.
            </p>
          </div>
          {/* Official Partner Logos */}
          <PartnerLogos />
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-6 mt-10 sm:mt-14">
        <div className="bg-linear-to-r from-accent/20 via-sand to-accent/20 p-10 sm:p-14 rounded-3xl border border-accent/40 space-y-6 shadow-xl">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Ready for Your Dream Journey?
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-foreground max-w-2xl mx-auto">
            Let Us Craft Your Bespoke Moroccan Escape
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Contact our local travel specialists in Marrakech today. Receive a tailored itinerary
            and quote from our local travel team.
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
        </div>
      </section>
    </div>
  );
}
