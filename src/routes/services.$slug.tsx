import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  Star,
  Clock,
  MapPin,
  CheckCircle2,
  Calendar,
  Send,
  ShieldCheck,
  Sparkles,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { TOURS_DATA } from "@/lib/data";
import { TourFAQ } from "@/components/TourFAQ";
import { toast } from "sonner";
import { sendCrmTrackingEvent } from "@/lib/crm-tracking";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const tour = TOURS_DATA.find((t) => t.slug === params.slug);
    if (!tour) {
      throw notFound();
    }
    return { tour };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.tour) {
      return { meta: [{ title: "Tour Not Found | Morocco Flawless" }] };
    }
    return {
      meta: [
        { title: `${loaderData.tour.title} | Morocco Flawless` },
        { name: "description", content: loaderData.tour.overview.slice(0, 150) },
        { property: "og:title", content: loaderData.tour.title },
        { property: "og:description", content: loaderData.tour.overview.slice(0, 150) },
        { property: "og:image", content: loaderData.tour.heroImage },
      ],
    };
  },
  component: IndividualServicePage,
});

// Tour route map URLs, matched by tour length. The 8-Day Discover Morocco
// tour has no map; the 8-Day Imperial Cities tour is matched by slug since
// two tours share the 8-day length.
const TOUR_MAP_BY_DURATION: Record<number, string> = {
  9: "https://assets.cdn.filesafe.space/feeqpteKthYSDKQJVGId/media/6ad9eca3e8a959fb7a6166ed.jpg",
  10: "https://assets.cdn.filesafe.space/feeqpteKthYSDKQJVGId/media/6ad9eca34a6b87d2790178e5.jpg",
  11: "https://assets.cdn.filesafe.space/feeqpteKthYSDKQJVGId/media/6ad9eca43699fd27a092a8aa.jpg",
  12: "https://assets.cdn.filesafe.space/feeqpteKthYSDKQJVGId/media/6ad9eca34a6b87d2790178e6.jpg",
  13: "https://assets.cdn.filesafe.space/feeqpteKthYSDKQJVGId/media/6ad9eca34a3f84ab5974a9c1.jpg",
  14: "https://assets.cdn.filesafe.space/feeqpteKthYSDKQJVGId/media/6ad9eca3a0c3fa1f7d71c54e.jpg",
  16: "https://assets.cdn.filesafe.space/feeqpteKthYSDKQJVGId/media/6ad9eca355feecaeeaa6cece.jpg",
};

const IMPERIAL_CITIES_MAP_URL =
  "https://assets.cdn.filesafe.space/feeqpteKthYSDKQJVGId/media/6ad9eca44a6b87d2790178fb.jpg";

function getTourMapUrl(tour: { slug: string; durationDays: number }): string | null {
  if (tour.slug === "8-days-imperial-cities-of-morocco-tour-from-casablanca") {
    return IMPERIAL_CITIES_MAP_URL;
  }
  return TOUR_MAP_BY_DURATION[tour.durationDays] ?? null;
}

function IndividualServicePage() {
  const { tour } = Route.useLoaderData();
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "itinerary" | "included" | "faqs">(
    "overview",
  );

  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
    travelDate: "",
    guestCount: "2",
    message: "",
  });

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.email) {
      toast.error("Please provide your name and email.");
      return;
    }

    const nameParts = bookingForm.name.trim().split(/\s+/);
    const firstName = nameParts[0] ?? "";
    const lastName = nameParts.slice(1).join(" ");

    try {
      const response = await sendCrmTrackingEvent({
        formId: `tour-inquiry-${tour.slug}`,
        formName: `Tour Inquiry: ${tour.title}`,
        contact: { firstName, lastName, email: bookingForm.email, phone: bookingForm.phone },
        tripDetails: `Inquiry for Tour: ${tour.title} on ${bookingForm.travelDate} for ${bookingForm.guestCount} guests. Note: ${bookingForm.message}`,
        smsConsent: false,
      });

      if (!response.ok) throw new Error("Request failed");

      setInquirySubmitted(true);
      toast.success("Inquiry submitted! Our Marrakech team will contact you shortly.");
    } catch {
      toast.error("We couldn't send your inquiry. Please try again, or message us on WhatsApp.");
    }
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Banner */}
      <div className="relative h-[60vh] min-h-[400px] flex items-end bg-primary text-primary-foreground">
        <img
          src={tour.heroImage}
          alt={tour.title}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pb-10 w-full space-y-4">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold text-accent hover:underline mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Tours Directory
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-primary-foreground/90">
            <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full font-bold">
              Starting in {tour.departureCity}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {tour.durationDays} Days / {tour.durationNights || 0} Nights
            </span>
            {tour.rating ? (
              <>
                <span>•</span>
                <div className="flex items-center text-gold">
                  <Star className="w-4 h-4 fill-gold mr-1" />
                  <span className="font-bold text-foreground">{tour.rating}</span>
                  <span className="text-muted-foreground ml-1">({tour.reviewCount} Reviews)</span>
                </div>
              </>
            ) : null}
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-foreground max-w-4xl">
            {tour.title}
          </h1>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Tour Details */}
        <div className="lg:col-span-2 space-y-10">
          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-border pb-2 overflow-x-auto">
            {(["overview", "itinerary", "included", "faqs"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeTab === tab
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* TAB: Overview */}
          {activeTab === "overview" && (
            <div className="space-y-8 animate-in fade-in">
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Expedition Overview
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {tour.overview}
                </p>
              </div>

              <div className="space-y-4 bg-secondary/30 p-6 rounded-2xl border border-border/50">
                <h3 className="font-serif text-xl font-bold text-foreground">Tour Highlights</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tour.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-foreground font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gallery Grid */}
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-foreground">Visual Highlights</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {tour.gallery.map((img, idx) => (
                    <div
                      key={idx}
                      className="h-40 rounded-xl overflow-hidden border border-border/50"
                    >
                      <img
                        src={img}
                        alt={`Gallery ${idx}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: Itinerary */}
          {activeTab === "itinerary" && (
            <div className="space-y-6 animate-in fade-in">
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Day-by-Day Itinerary
              </h2>
              {(() => {
                const mapUrl = getTourMapUrl(tour);
                return mapUrl ? (
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      Tour Route Map
                    </h3>
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-2xl overflow-hidden border border-border/60"
                    >
                      <img
                        src={mapUrl}
                        alt={`${tour.title} route map`}
                        width={1400}
                        height={933}
                        loading="lazy"
                        className="w-full h-auto"
                      />
                    </a>
                  </div>
                ) : null;
              })()}
              <div className="space-y-6 border-l-2 border-accent/40 pl-6 ml-2">
                {tour.itinerary.map((step) => (
                  <div key={step.day} className="relative space-y-2">
                    <div className="absolute -left-[31px] top-0 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                      {step.day}
                    </div>
                    <h3 className="font-serif text-lg font-bold text-foreground">
                      Day {step.day}: {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                    {step.accommodation && (
                      <span className="inline-block text-[11px] font-semibold text-accent bg-accent/10 px-2.5 py-1 rounded-md">
                        Stay: {step.accommodation}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: Included / Excluded */}
          {activeTab === "included" && (
            <div className="space-y-8 animate-in fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="bg-card p-6 rounded-2xl border border-border/60 space-y-4">
                  <h3 className="font-serif text-xl font-bold text-foreground text-accent">
                    What is Included
                  </h3>
                  {tour.inclusionCategories && tour.inclusionCategories.length > 0 ? (
                    <div className="space-y-4">
                      {tour.inclusionCategories.map((cat) => (
                        <div key={cat.label} className="space-y-2">
                          <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                            {cat.label}
                          </p>
                          <ul className="space-y-2 text-xs text-muted-foreground">
                            {cat.items.map((inc, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="space-y-2.5 text-xs text-muted-foreground">
                      {tour.included.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="bg-card p-6 rounded-2xl border border-border/60 space-y-4">
                  <h3 className="font-serif text-xl font-bold text-foreground text-destructive">
                    What is Excluded
                  </h3>
                  <ul className="space-y-2.5 text-xs text-muted-foreground">
                    {tour.excluded.map((exc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-destructive font-bold">✕</span>
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {tour.customizationNote && (
                <div className="bg-secondary/40 border border-border/60 rounded-2xl p-6 space-y-2">
                  <h3 className="font-serif text-base font-bold text-foreground">Good to Know</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {tour.customizationNote}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB: FAQs */}
          {activeTab === "faqs" && (
            <div className="space-y-4 animate-in fade-in">
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {tour.faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="bg-card p-6 rounded-2xl border border-border/60 space-y-2"
                  >
                    <h3 className="font-serif text-base font-bold text-foreground">
                      {faq.question}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar: Booking Form Widget */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 bg-card p-8 rounded-3xl border border-accent/40 shadow-xl space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Private Tour Pricing
              </span>
              <div className="flex items-baseline gap-2">
                {tour.priceUSD ? (
                  <>
                    <span className="font-serif text-3xl font-bold text-foreground">
                      ${tour.priceUSD}
                    </span>
                    <span className="text-xs text-muted-foreground">/ person</span>
                    {tour.originalPriceUSD && (
                      <span className="text-xs text-muted-foreground line-through">
                        ${tour.originalPriceUSD}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="font-serif text-2xl font-bold text-foreground">
                    Personalized Quote
                  </span>
                )}
              </div>
              {!tour.priceUSD && (
                <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                  Prices are tailored to your group size, dates, accommodation level, and itinerary.
                  Enquire now for a personalized quote.
                </p>
              )}
            </div>

            {inquirySubmitted ? (
              <div className="bg-accent/10 p-6 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-accent mx-auto" />
                <h4 className="font-serif text-lg font-bold text-foreground">Inquiry Sent!</h4>
                <p className="text-xs text-muted-foreground">
                  Our Marrakech team will send your custom quote to your email within a few hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Your Full Name *
                  </label>
                  <Input
                    required
                    placeholder="Full Name"
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Email Address *
                  </label>
                  <Input
                    required
                    type="email"
                    placeholder="name@example.com"
                    value={bookingForm.email}
                    onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Phone / WhatsApp
                  </label>
                  <Input
                    placeholder="+1 (555) 000-0000"
                    value={bookingForm.phone}
                    onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Preferred Travel Date
                  </label>
                  <Input
                    type="date"
                    value={bookingForm.travelDate}
                    onChange={(e) => setBookingForm({ ...bookingForm, travelDate: e.target.value })}
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Number of Guests
                  </label>
                  <Input
                    type="number"
                    min="1"
                    max="30"
                    value={bookingForm.guestCount}
                    onChange={(e) => setBookingForm({ ...bookingForm, guestCount: e.target.value })}
                    className="rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-2xl font-bold h-12"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Enquire Now
                </Button>
              </form>
            )}

            <div className="pt-2 border-t border-border/50 text-center text-xs text-muted-foreground space-y-1">
              <p className="flex items-center justify-center gap-1">
                <ShieldCheck className="w-4 h-4 text-accent" />
                No Booking Fees • Private & Tailor-Made
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Shared Tour FAQ — below package details */}
      <TourFAQ />
    </div>
  );
}
