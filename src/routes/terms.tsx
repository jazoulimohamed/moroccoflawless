import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FileText,
  CreditCard,
  XCircle,
  RefreshCw,
  MapPinned,
  ShieldAlert,
  Plane,
  AlertTriangle,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Morocco Flawless Travel" },
      {
        name: "description",
        content:
          "Terms and conditions for Morocco Flawless Travel private tours: reservation, payment policy, cancellation policy, changes, tour operation, travel insurance, liability, and passport and visa requirements.",
      },
      { property: "og:title", content: "Terms & Conditions | Morocco Flawless Travel" },
      {
        property: "og:description",
        content:
          "Reservation, payment, cancellation, changes, tour operation, travel insurance, and liability terms for Morocco Flawless Travel private tours.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: TermsPage,
});

const SECTIONS = [
  {
    icon: FileText,
    title: "Reservation and Confirmation",
    body: [
      "We require a completed booking form and a 25% deposit of the total tour price to secure your reservation.",
      "Confirmation of your booking will be sent by email, including your itinerary and payment instructions. Please review the confirmation carefully and notify us immediately of any discrepancies.",
    ],
  },
  {
    icon: CreditCard,
    title: "Payment Policy",
    body: [
      "A 25% deposit is required at the time of booking to secure your reservation. The remaining balance must be paid 30 days before the start of your tour.",
      "For bookings made within 30 days of departure, full payment is required at the time of booking.",
      "Payments can be made by bank transfer to our company bank account or through available online payment methods. Please note that any bank or payment processing charges associated with the payment are the responsibility of the guest.",
    ],
  },
  {
    icon: XCircle,
    title: "Cancellation Policy",
    body: [
      "All cancellations must be submitted in writing.",
      "More than 30 days before departure: A full refund will be provided, excluding the non-refundable 25% deposit.",
      "15–30 days before departure: A 50% cancellation fee will apply.",
      "Less than 15 days before departure: The booking is non-refundable.",
      "In cases of unforeseen circumstances beyond the traveler's control, such as airport closures, government travel restrictions, or major transportation disruptions, Morocco Flawless Travel may offer a travel credit for the amount paid, valid for a future tour.",
    ],
  },
  {
    icon: RefreshCw,
    title: "Changes and Amendments",
    body: [
      "Any changes to your confirmed booking, including dates, itinerary, or number of travelers, must be requested in writing as early as possible.",
      "We will do our best to accommodate changes, subject to availability. Any additional costs arising from requested amendments are the responsibility of the guest.",
    ],
  },
  {
    icon: MapPinned,
    title: "Tour Operation",
    body: [
      "Morocco Flawless Travel reserves the right to modify itineraries when necessary due to weather conditions, road closures, or circumstances beyond our reasonable control.",
      "We will always make reasonable efforts to provide alternative arrangements of a similar standard and value.",
      "In the unlikely event that a tour must be cancelled by Morocco Flawless Travel and no suitable alternative can be provided, a full refund of amounts paid for the cancelled tour will be provided.",
    ],
  },
  {
    icon: ShieldAlert,
    title: "Travel Insurance",
    body: [
      "We strongly recommend that all guests obtain comprehensive travel insurance prior to departure, covering medical emergencies, trip cancellation or interruption, loss of luggage, and personal liability.",
      "Morocco Flawless Travel is not responsible for costs arising from the absence of adequate travel insurance.",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Liability",
    body: [
      "Morocco Flawless Travel acts as an agent for transportation providers, accommodation providers, guides, activity providers, and other third-party service providers.",
      "While we carefully select our partners and make every reasonable effort to ensure a safe and enjoyable experience, we are not responsible for injury, damage, loss, accident, delay, or irregularity caused by third-party service providers or circumstances beyond our reasonable control, including force majeure, except where liability cannot legally be excluded under applicable law.",
      "Guests participate in activities at their own responsibility and are expected to follow reasonable safety instructions.",
    ],
  },
  {
    icon: Plane,
    title: "Passport, Visa, and Health Requirements",
    body: [
      "Guests are responsible for ensuring that they hold a valid passport and any required visa or travel authorization for entry into Morocco.",
      "Guests are also responsible for checking and complying with applicable health requirements or recommended vaccinations before travel.",
      "Morocco Flawless Travel accepts no responsibility for costs or consequences resulting from a guest's failure to comply with applicable passport, visa, health, or entry requirements.",
    ],
  },
  {
    icon: MessageSquare,
    title: "SMS / Text Messaging Terms",
    body: [
      "Program Name: Morocco Flawless Travel Trip Updates.",
      "Messages relate to your inquiry, itinerary, booking confirmations, payment reminders, and travel updates. Message frequency varies. Message and data rates may apply.",
      "Reply STOP to cancel and HELP for help. Carriers are not liable for delayed or undelivered messages. Consent is not a condition of purchase.",
      "For full details on how we handle your information, see our Privacy Policy.",
    ],
  },
];

function TermsPage() {
  return (
    <div className="py-12 px-4 sm:px-8 max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center space-y-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          Terms & Conditions
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
          Booking Terms & Conditions
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Please read these terms carefully. They govern your booking and travel with Morocco
          Flawless Travel.
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {SECTIONS.map((section) => {
          const Icon = section.icon;
          return (
            <div
              key={section.title}
              className="bg-card p-7 sm:p-8 rounded-2xl border border-border/60 shadow-sm space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-accent/20 text-accent flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-xl font-bold text-foreground">{section.title}</h2>
              </div>
              <div className="space-y-3 pl-1">
                {section.body.map((para, i) => (
                  <p key={i} className="text-sm text-muted-foreground leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer links */}
      <div className="flex flex-wrap justify-center gap-4 pt-2">
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/legal-notice">Legal Notice</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/privacy-policy">Privacy Policy</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/contact">Contact Us</Link>
        </Button>
        <Button
          asChild
          className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full"
        >
          <Link to="/custom-trip">Plan My Trip</Link>
        </Button>
      </div>
    </div>
  );
}
