import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  Compass,
  MessageCircle,
  Clock,
  BedDouble,
  ArrowUpCircle,
  UtensilsCrossed,
  ConciergeBell,
  Sparkles,
  Send,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { IMAGES } from "@/lib/data";
import { BRAND } from "@/lib/brand";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/travel-agents")({
  head: () => ({
    meta: [
      { title: "For Travel Agents & B2B Partners | Morocco DMC" },
      {
        name: "description",
        content:
          "Morocco Flawless Travel is a locally based Moroccan DMC and tour operator partnering with international travel agencies and tour operators for tailor-made private Morocco tours and ground services.",
      },
      {
        property: "og:title",
        content: "For Travel Agents & B2B Partners | Morocco Flawless Travel",
      },
      {
        property: "og:description",
        content:
          "Your trusted local Morocco DMC. Fully tailor-made private tours, fast communication, 24/7 on-the-ground support, and carefully selected hotels and riads for your clients.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: TravelAgentsPage,
});

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "A Local Moroccan DMC You Can Trust",
    description:
      "We are a locally owned and operated Moroccan travel company, managed by native Moroccans with extensive experience in tourism and hospitality. Our local knowledge allows us to go beyond standard tourist programs and create authentic, carefully designed experiences while maintaining high standards of comfort, service, and reliability. We act as an extension of your team on the ground in Morocco, protecting your relationship with your clients while taking care of the local operations.",
  },
  {
    icon: Compass,
    title: "Fully Tailor-Made Morocco Private Tours",
    description:
      "Every client is different — so every journey should be different. We do not rely only on fixed itineraries. Our travel designers create customized programs according to your clients' interests, travel style, budget, preferred accommodation, pace, and special requests. Whether your clients are looking for a luxury Morocco tour, private family holiday, honeymoon, cultural journey, Sahara Desert adventure, wellness escape, or exclusive group experience, we can create and operate the right itinerary.",
  },
  {
    icon: MessageCircle,
    title: "Fast & Direct Communication",
    description:
      "Our B2B partners have direct access to our experienced travel advisors and operations team. We communicate through email, WhatsApp, phone, or other preferred channels, allowing us to respond quickly to requests, changes, and special arrangements. We aim to provide detailed proposals and itineraries within 24 hours, whenever possible, so you can respond to your clients quickly and confidently.",
  },
  {
    icon: Clock,
    title: "24/7 Local Assistance & On-the-Ground Support",
    description:
      "Our responsibility does not end when your clients arrive in Morocco. Our local operations team remains available throughout the journey to coordinate services, solve unexpected situations, and make sure everything runs smoothly. From airport arrival to departure, your clients benefit from 24/7 local assistance and emergency support, giving both you and your travelers peace of mind.",
  },
  {
    icon: BedDouble,
    title: "Carefully Selected Hotels & Riads",
    description:
      "Accommodation plays an important role in the Morocco experience. We personally select and recommend boutique riads, luxury hotels, desert camps, and unique properties based on location, comfort, service quality, atmosphere, authenticity, and overall guest experience. Our local relationships and operational presence also allow us to follow up with properties and help ensure that the accommodation arrangements meet the agreed standards.",
  },
  {
    icon: ArrowUpCircle,
    title: "Room Upgrades & Special Requests",
    description:
      "Where availability allows, our relationships with hotels and riads can help us arrange room upgrades, preferred room locations, special amenities, and personalized requests. We always aim to add value wherever possible and make your clients feel genuinely welcomed.",
  },
  {
    icon: UtensilsCrossed,
    title: "Authentic Restaurants & Culinary Experiences",
    description:
      "Moroccan cuisine is an essential part of the travel experience. Our local knowledge helps us recommend restaurants based not only on food quality, but also on atmosphere, location, service, authenticity, menu, and overall guest experience. From traditional Moroccan restaurants to carefully selected gourmet experiences, we can arrange dining recommendations and reservations suited to your clients.",
  },
  {
    icon: ConciergeBell,
    title: "Complimentary Concierge Support",
    description:
      "Our concierge assistance is available to help make your clients' stay easier and more enjoyable. We can assist with restaurant reservations, special occasions and celebrations, local recommendations, unique experiences, additional activities, shopping and local discoveries, and special requests during the journey. Your clients simply need to ask — our local team is there to help.",
  },
];

const CONCIERGE_ITEMS = [
  "Restaurant reservations",
  "Special occasions and celebrations",
  "Local recommendations",
  "Unique experiences",
  "Additional activities",
  "Shopping and local discoveries",
  "Special requests during the journey",
];

function TravelAgentsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    agency: "",
    role: "",
    clientType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast.error("Please fill in required fields.");
      return;
    }

    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "travel-agents-partnership",
      formData: {
        first_name: formData.name,
        email: formData.email,
        phone: formData.phone,
        calendar_notes: `B2B Partnership Inquiry. Agency: ${formData.agency || "TBD"}. Role: ${formData.role || "TBD"}. Client type: ${formData.clientType || "TBD"}. Message: ${formData.message}`,
      },
      formLabels: {
        first_name: "Contact Name",
        email: "Email Address",
        phone: "Phone Number",
        calendar_notes: "Agency & Partnership Details",
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      trackingId: "tk_a8978d1d33704e77a202891475817ea5",
      locationId: "feeqpteKthYSDKQJVGId",
      projectId: "1789009789805819909",
      sessionId: crypto.randomUUID(),
      properties: {
        deviceType: "desktop",
        source: "ai_studio",
        projectId: "1789009789805819909",
        formName: "Travel Agents Partnership",
      },
    };

    fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
      method: "POST",
      headers: { version: "2021-07-28" },
      body: JSON.stringify(trackingPayload),
    }).catch(() => {});

    setSubmitted(true);
    toast.success("Your partnership inquiry has been sent to our B2B team.");
  };

  return (
    <div className="space-y-16 py-12 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* HERO */}
      <div className="text-center space-y-5 max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          For Travel Agents & B2B Partners
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
          Your Trusted Local Partner for Morocco
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed">
          <strong className="text-foreground">Morocco Flawless Travel</strong> is a locally based
          Moroccan tour operator and{" "}
          <strong className="text-foreground">DMC (Destination Management Company)</strong>{" "}
          specializing in tailor-made private tours, luxury travel, and high-quality ground services
          throughout Morocco.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          We work with international travel agencies, tour operators, travel advisors, and luxury
          travel specialists looking for a trusted local partner to design and operate exceptional
          Morocco experiences for their clients.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          From the first inquiry to the final departure, our experienced local team takes care of
          every detail — including accommodation, private transportation, expert guides, activities,
          restaurants, desert experiences, and on-the-ground support.
        </p>
        <p className="text-base sm:text-lg text-foreground font-medium leading-relaxed">
          Our goal is simple: to make Morocco seamless for you and unforgettable for your clients.
        </p>
      </div>

      {/* WHY PARTNER */}
      <div className="space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Why Partner With Morocco Flawless Travel?
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            A Local DMC Built for B2B
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="bg-card p-7 rounded-2xl border border-border/60 hover:shadow-lg transition-all space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
                  <Icon className="w-6 h-6" />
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

      {/* CONCIERGE EXAMPLES */}
      <div className="bg-secondary/40 p-8 sm:p-10 rounded-3xl border border-border/60 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
            <ConciergeBell className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Complimentary Concierge Support
          </h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Our concierge assistance is available to help make your clients' stay easier and more
          enjoyable. We can assist with:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CONCIERGE_ITEMS.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 bg-card p-3.5 rounded-xl border border-border/50 text-xs text-foreground font-medium"
            >
              <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground italic">
          Your clients simply need to ask — our local team is there to help.
        </p>
      </div>

      {/* YOUR CLIENTS. OUR LOCAL EXPERTISE. */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/40">
        <img
          src={IMAGES.groupMountainVillage}
          alt="Happy travel group guided by a local Moroccan host with mountain village panoramic backdrop"
          className="w-full h-[360px] object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/60 to-primary/30" />
        <div className="absolute inset-0 flex items-center">
          <div className="p-8 sm:p-12 max-w-2xl space-y-4 text-primary-foreground">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              Your Clients. Our Local Expertise.
            </h2>
            <p className="text-sm leading-relaxed text-primary-foreground/90">
              When you partner with Morocco Flawless Travel, you gain more than a supplier. You gain
              a trusted local Morocco DMC that understands your clients, your standards, and the
              importance of reliable service.
            </p>
            <p className="text-sm leading-relaxed text-primary-foreground/90">
              We combine local expertise, personalized service, carefully selected suppliers,
              professional operations, and 24/7 support to deliver seamless Morocco travel
              experiences. Whether you are looking for a partner for individual FIT travelers,
              luxury clients, families, couples, honeymooners, or private groups, we can design and
              operate the experience on your behalf.
            </p>
          </div>
        </div>
      </div>

      {/* PARTNERSHIP FORM */}
      <div className="space-y-6">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Let's Build Morocco Experiences Together
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Discuss a Partnership
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            If you are a travel agency or tour operator looking for a reliable B2B partner in
            Morocco, we would be happy to work with you. Tell us about your clients, your
            requirements, and the type of Morocco experience you are looking to create.
          </p>
        </div>

        {submitted ? (
          <div className="bg-card p-10 rounded-3xl border border-accent/40 shadow-xl text-center space-y-6 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-accent/20 text-accent mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-foreground">Inquiry Received!</h2>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md mx-auto">
              Thank you, <strong className="text-foreground">{formData.name}</strong>! Our B2B team
              will review your partnership request and respond within 24 hours, whenever possible.
            </p>
            <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-full">
              Submit Another Inquiry
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-card p-8 sm:p-10 rounded-3xl border border-border/80 shadow-xl space-y-6 max-w-3xl mx-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Your Name *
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
                  placeholder="name@agency.com"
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
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Agency / Company Name
                </label>
                <Input
                  placeholder="Your travel agency"
                  value={formData.agency}
                  onChange={(e) => setFormData({ ...formData, agency: e.target.value })}
                  className="rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Your Role
                </label>
                <Input
                  placeholder="e.g. Travel Advisor, Tour Operator"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Typical Client Type
                </label>
                <select
                  value={formData.clientType}
                  onChange={(e) => setFormData({ ...formData, clientType: e.target.value })}
                  className="w-full bg-background border border-input rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">Select client type</option>
                  <option value="FIT individual travelers">FIT individual travelers</option>
                  <option value="Luxury clients">Luxury clients</option>
                  <option value="Families">Families</option>
                  <option value="Couples & honeymooners">Couples & honeymooners</option>
                  <option value="Private groups">Private groups</option>
                  <option value="Mixed">Mixed</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                Tell Us About Your Requirements
              </label>
              <Textarea
                rows={4}
                placeholder="Describe the type of Morocco experiences you are looking to create for your clients..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="rounded-xl"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-2xl font-bold h-12"
            >
              <Send className="w-4 h-4 mr-2" />
              Discuss a Partnership
            </Button>
          </form>
        )}
      </div>

      {/* CLOSING */}
      <div className="bg-gradient-to-r from-accent/20 via-sand to-accent/20 p-10 rounded-3xl border border-accent/40 space-y-5 text-center">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
          Morocco Flawless Travel — Your Local Partner in Morocco.
        </h2>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-bold px-8 shadow-lg"
          >
            <a href={`mailto:${BRAND.email}`}>
              <Sparkles className="w-5 h-5 mr-2" />
              Email Our B2B Team
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full border-primary/30">
            <a href={BRAND.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp Us
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
