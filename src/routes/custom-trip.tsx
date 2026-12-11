import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Send, CheckCircle2, Plane, Users, Hotel, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { HowFlawlessWorks } from "@/components/HowFlawlessWorks";
import { SmsConsentField, FormSubmitNotice } from "@/components/SmsConsent";
import { PaymentLogos } from "@/components/PaymentLogos";
import { IMAGES } from "@/lib/data";
import {
  ACCOMMODATION_TIERS,
  EXPERIENCE_TYPES,
  KEY_DETAILS,
  EXCLUSIONS,
  INCLUDED_BLOCKS,
  PAY_ICON,
  EXCL_ICON,
  INTEREST_OPTIONS,
} from "@/lib/custom-tour-data";
import { toast } from "sonner";
import { sendCrmTrackingEvent } from "@/lib/crm-tracking";

export const Route = createFileRoute("/custom-trip")({
  head: () => ({
    meta: [
      { title: "Custom-Made Morocco Tours | Tailor-Made Private Journeys" },
      {
        name: "description",
        content:
          "Plan your custom-made Morocco tour with Morocco Flawless Travel. Tell us your dates, airports, travelers, accommodation style and interests, and our local Marrakech specialists will design your personalized itinerary.",
      },
      { property: "og:title", content: "Custom-Made Morocco Tours | Morocco Flawless Travel" },
      {
        property: "og:description",
        content:
          "Easy, personal, and truly tailor-made Morocco journeys. Share your travel dreams and our local team will craft a private itinerary around you.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CustomTripPage,
});

function CustomTripPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    travelDates: "",
    durationDays: "7",
    arrivalAirport: "",
    departureAirport: "",
    flightTimes: "",
    travelersCount: "2",
    childrenAges: "",
    roomsCount: "1",
    accommodationStyle: "5-star",
    interests: [] as string[],
    budgetPerPerson: "$1000-$2000",
    specialNotes: "",
  });

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.name) {
      toast.error("Please fill in your name and email.");
      return;
    }

    setIsSubmitting(true);

    const nameParts = formData.name.trim().split(/\s+/);
    const firstName = nameParts[0] ?? "";
    const lastName = nameParts.slice(1).join(" ");

    try {
      const response = await sendCrmTrackingEvent({
        formId: "custom-trip-designer",
        formName: "Custom Trip Designer",
        contact: { firstName, lastName, email: formData.email, phone: formData.phone },
        tripDetails: `Custom Trip Request: ${formData.durationDays} days. Arrival airport: ${formData.arrivalAirport || "TBD"}. Departure airport: ${formData.departureAirport || "TBD"}. Approx flight times: ${formData.flightTimes || "TBD"}. Travelers: ${formData.travelersCount}. Children ages: ${formData.childrenAges || "N/A"}. Rooms: ${formData.roomsCount}. Accommodation: ${formData.accommodationStyle}. Budget: ${formData.budgetPerPerson}. Travel dates: ${formData.travelDates || "TBD"}. Interests: ${formData.interests.join(", ")}. Notes: ${formData.specialNotes}`,
        smsConsent,
      });

      if (!response.ok) throw new Error("Request failed");

      setSubmitted(true);
      toast.success("Your custom trip inquiry has been sent to our Marrakech experts!");
    } catch {
      toast.error("We couldn't send your request. Please try again, or message us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-16 py-12">
      {/* INTRO */}
      <div className="px-4 sm:px-8 max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 text-accent font-semibold text-xs tracking-wider uppercase">
            <Sparkles className="w-4 h-4" />
            <span>How Morocco Flawless Travel Works</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
            Easy, Personal, and Truly Tailor-Made
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            Planning a trip to Morocco can feel overwhelming. There are so many routes, cities,
            hotels, and experiences to choose from. That's where we come in.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/40 h-[340px]">
            <img
              src={IMAGES.travelerDuneCrest}
              alt="Traveler standing on a golden Sahara sand dune"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
          <div className="space-y-4">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              At <strong className="text-foreground">Morocco Flawless Travel</strong>, you don't
              need to work hard to create the trip you've been dreaming of. We are locals, born and
              raised in Morocco, with years of hands-on experience traveling throughout the country,
              from north to south.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our deep local knowledge, combined with constant attention to our guests' feedback,
              means you can confidently leave the details in our hands.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our goal is simple: to design a seamless, stress-free journey that reflects your
              travel style, interests, and expectations.
            </p>
          </div>
        </div>
      </div>

      {/* THE FIRST STEPS */}
      <div className="px-4 sm:px-8 max-w-5xl mx-auto space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            The First Steps
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Designing Your Custom Morocco Tour
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Every tailor-made tour starts with understanding you. From the beginning, we focus on
            creating the most efficient and enjoyable route while allowing enough time to truly
            experience each destination rather than simply rushing from one place to another.
          </p>
        </div>

        <div className="bg-secondary/40 p-8 sm:p-10 rounded-3xl border border-border/60">
          <p className="text-sm font-semibold text-foreground mb-4">
            We'll learn what kind of experience you're looking for, whether that means:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {EXPERIENCE_TYPES.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 bg-card p-4 rounded-xl border border-border/50 text-xs text-foreground font-medium"
              >
                <Sparkles className="w-4 h-4 text-accent shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card p-8 sm:p-10 rounded-3xl border border-accent/30 shadow-sm space-y-4">
          <h3 className="font-serif text-xl font-bold text-foreground">
            To Start Planning, We'll Ask for a Few Key Details
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted-foreground">
            {KEY_DETAILS.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ACCOMMODATION TIERS */}
      <div className="px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Choose the Accommodation Style That Suits You
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Three Levels of Comfort
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACCOMMODATION_TIERS.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.title}
                className="bg-card p-7 rounded-2xl border border-border/60 hover:shadow-lg transition-all space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground">{tier.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{tier.description}</p>
              </div>
            );
          })}
        </div>
        <p className="text-center text-sm text-muted-foreground max-w-2xl mx-auto">
          Once we have this information, we'll create a{" "}
          <strong className="text-foreground">personalized itinerary for your review</strong>,
          including your proposed route, pricing, and carefully selected hotel recommendations.
        </p>
      </div>

      {/* WHAT'S INCLUDED */}
      <div className="px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            What's Included in Your Morocco Tour
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Clear, Comfortable, and Transparent
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Transparency is at the heart of how we work. We clearly explain what is and isn't
            included in your tour, so there are no surprises once you arrive. Our priority is for
            you to experience the magic of Morocco feeling relaxed, confident, and well taken care
            of from the moment you arrive until your departure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INCLUDED_BLOCKS.map((block) => {
            const Icon = block.icon;
            return (
              <div
                key={block.title}
                className="bg-card p-7 rounded-2xl border border-border/60 space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground">{block.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{block.description}</p>
                {"note" in block && block.note && (
                  <p className="text-[11px] text-muted-foreground italic">{block.note}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* WHAT'S NOT INCLUDED */}
      <div className="px-4 sm:px-8 max-w-5xl mx-auto">
        <div className="bg-card p-8 sm:p-10 rounded-3xl border border-border/60 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center">
              <EXCL_ICON className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-foreground">What's Not Included</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            To keep everything transparent, the following are generally not included in your tour
            package:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {EXCLUSIONS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 bg-secondary/40 px-4 py-3 rounded-xl text-xs text-foreground font-medium"
              >
                <span className="text-destructive font-bold">✕</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* HOW TO BOOK & PAY */}
      <div className="px-4 sm:px-8 max-w-5xl mx-auto">
        <div className="bg-gradient-to-r from-accent/15 via-sand to-accent/15 p-8 sm:p-10 rounded-3xl border border-accent/40 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
              <PAY_ICON className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-foreground">How to Book & Pay</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Once your itinerary is finalized and you're happy with your travel plans, securing your
            trip is simple. To reserve your dates and begin confirming your accommodations, we
            require a <strong className="text-foreground">25% deposit</strong> of the total trip
            price. Payment is made securely by credit card through an invoice.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The remaining balance is due <strong className="text-foreground">30 days</strong> before
            your arrival in Morocco. If you're traveling with friends or as part of a larger group,
            we're happy to issue separate invoices upon request.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Once your deposit is received, we'll take care of the rest — from confirming your
            accommodations to organizing the details of your journey, so you can focus on looking
            forward to your Moroccan adventure.
          </p>

          {/* Accepted Payment Methods Strip */}
          <div className="pt-2">
            <div className="bg-card/70 backdrop-blur-xs p-2 sm:p-2.5 rounded-xl border border-border/50 shadow-xs max-w-xl mx-auto flex items-center justify-center">
              <PaymentLogos />
            </div>
          </div>
        </div>
      </div>

      {/* THE FORM */}
      <div className="px-4 sm:px-8 max-w-4xl mx-auto">
        <div className="text-center space-y-3 mb-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Your Morocco. Your Way.
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Tell Us What You're Dreaming Of
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Whether you already know exactly what you want to see or simply have an idea of the kind
            of experience you're looking for, we're here to turn it into a personalized Morocco
            journey. Let's start creating your custom-made Morocco tour.
          </p>
        </div>

        {submitted ? (
          <div className="bg-card p-10 rounded-3xl border border-accent/40 shadow-xl text-center space-y-6 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-accent/20 text-accent mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Custom Request Received!
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md mx-auto">
              Thank you, <strong className="text-foreground">{formData.name}</strong>! One of our
              senior Moroccan travel specialists will review your preferences and email your custom
              itinerary proposal within 24 hours, whenever possible.
            </p>
            <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-full">
              Submit Another Custom Request
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-card p-8 sm:p-12 rounded-3xl border border-border/80 shadow-xl space-y-8"
          >
            {/* 1. Traveler Information */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-foreground flex items-center gap-2 border-b border-border/50 pb-2">
                <Users className="w-5 h-5 text-accent" />
                <span>1. Traveler Information</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Full Name *
                  </label>
                  <Input
                    required
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Phone / WhatsApp
                  </label>
                  <Input
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* 2. Trip & Flight Details */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-foreground flex items-center gap-2 border-b border-border/50 pb-2">
                <Plane className="w-5 h-5 text-accent" />
                <span>2. Trip & Flight Details</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Duration (Days)
                  </label>
                  <Input
                    type="number"
                    min="1"
                    max="30"
                    value={formData.durationDays}
                    onChange={(e) => setFormData({ ...formData, durationDays: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Approximate Travel Month / Year
                  </label>
                  <Input
                    placeholder="e.g. October 2026"
                    value={formData.travelDates}
                    onChange={(e) => setFormData({ ...formData, travelDates: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Arrival Airport
                  </label>
                  <Input
                    placeholder="e.g. Casablanca (CMN)"
                    value={formData.arrivalAirport}
                    onChange={(e) => setFormData({ ...formData, arrivalAirport: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Departure Airport
                  </label>
                  <Input
                    placeholder="e.g. Marrakech (RAK)"
                    value={formData.departureAirport}
                    onChange={(e) => setFormData({ ...formData, departureAirport: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Approximate Flight Times (if known)
                  </label>
                  <Input
                    placeholder="e.g. Arriving Oct 12 at 14:00, departing Oct 19 at 10:00"
                    value={formData.flightTimes}
                    onChange={(e) => setFormData({ ...formData, flightTimes: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* 3. Travelers & Rooms */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-foreground flex items-center gap-2 border-b border-border/50 pb-2">
                <Users className="w-5 h-5 text-accent" />
                <span>3. Travelers & Rooms</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Number of Travelers
                  </label>
                  <Input
                    type="number"
                    min="1"
                    max="30"
                    value={formData.travelersCount}
                    onChange={(e) => setFormData({ ...formData, travelersCount: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Children's Ages (if applicable)
                  </label>
                  <Input
                    placeholder="e.g. 6, 9"
                    value={formData.childrenAges}
                    onChange={(e) => setFormData({ ...formData, childrenAges: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Number of Rooms Required
                  </label>
                  <Input
                    type="number"
                    min="1"
                    max="15"
                    value={formData.roomsCount}
                    onChange={(e) => setFormData({ ...formData, roomsCount: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* 4. Accommodation & Budget */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-foreground flex items-center gap-2 border-b border-border/50 pb-2">
                <Hotel className="w-5 h-5 text-accent" />
                <span>4. Accommodation & Budget</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Preferred Accommodation Style
                  </label>
                  <select
                    value={formData.accommodationStyle}
                    onChange={(e) =>
                      setFormData({ ...formData, accommodationStyle: e.target.value })
                    }
                    className="w-full bg-background border border-input rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="5-star">Luxury 5-Star Hotels</option>
                    <option value="4-star">Premium 4-Star Hotels</option>
                    <option value="3-star">Comfortable 3-Star Hotels</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Est. Budget Per Person (USD)
                  </label>
                  <select
                    value={formData.budgetPerPerson}
                    onChange={(e) => setFormData({ ...formData, budgetPerPerson: e.target.value })}
                    className="w-full bg-background border border-input rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="$500-$1000">$500 – $1,000 / person</option>
                    <option value="$1000-$2000">$1,000 – $2,000 / person</option>
                    <option value="$2000-$3500">$2,000 – $3,500 / person</option>
                    <option value="$3500+">$3,500+ per person</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 5. Interests */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Select Travel Interests (Click to toggle)
              </label>
              <div className="flex flex-wrap gap-2">
                {INTEREST_OPTIONS.map((item) => {
                  const active = formData.interests.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleInterest(item)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        active
                          ? "bg-accent text-accent-foreground border-accent font-bold shadow-sm"
                          : "bg-background text-muted-foreground border-input hover:border-accent"
                      }`}
                    >
                      {active ? "✓ " : "+ "} {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6. Special Notes */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Special Requests, Dietary Requirements or Notes
              </label>
              <Textarea
                rows={3}
                placeholder="Tell us any specific cities you wish to see or preferences..."
                value={formData.specialNotes}
                onChange={(e) => setFormData({ ...formData, specialNotes: e.target.value })}
                className="rounded-xl"
              />
            </div>

            <SmsConsentField checked={smsConsent} onChange={setSmsConsent} />

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-2xl font-bold h-13 text-base shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5 mr-2" />
              {isSubmitting ? "Sending..." : "Plan My Trip"}
            </Button>
            <FormSubmitNotice />
            <p className="text-center text-[11px] text-muted-foreground flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-accent" />
              No obligation. Your details are sent directly to our Marrakech team.
            </p>
          </form>
        )}
      </div>

      {/* HOW FLAWLESS WORKS */}
      <HowFlawlessWorks withCta={false} />
    </div>
  );
}
