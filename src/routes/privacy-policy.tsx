import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, MessageSquare, Lock, Users, FileText, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Morocco Flawless Travel SARL AU" },
      {
        name: "description",
        content:
          "Privacy Policy for Morocco Flawless Travel SARL AU. Learn how we collect, use, and protect your information, including SMS/text messaging terms and your rights.",
      },
      { property: "og:title", content: "Privacy Policy | Morocco Flawless Travel SARL AU" },
      {
        property: "og:description",
        content:
          "How Morocco Flawless Travel collects, uses, and safeguards your information, including SMS/text messaging consent and your privacy rights.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: PrivacyPolicyPage,
});

const SECTIONS = [
  {
    icon: FileText,
    title: "Information We Collect",
    body: [
      "We collect the information you voluntarily provide through our contact and trip-request forms, including your name, email address, phone or WhatsApp number, and the trip details you share with us (such as travel dates, airports, number of travelers, accommodation preferences, interests, and any special requests).",
    ],
  },
  {
    icon: Users,
    title: "How We Use Information",
    body: [
      "We use the information you provide to respond to your inquiries, prepare your itinerary and quote, manage your booking, and send you trip-related communications such as confirmations, reminders, and travel updates.",
    ],
  },
  {
    icon: MessageSquare,
    title: "SMS / Text Messaging",
    body: [
      "If you opt in, we may send text messages about your inquiry, itinerary, booking, and travel updates. Message frequency varies. Message and data rates may apply. You can reply STOP to opt out at any time, or reply HELP for help or contact us.",
      "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Sharing With Service Providers",
    body: [
      "We share your information only with the drivers, guides, and hotels needed to deliver your booked trip. We never share your SMS consent data with any third party.",
    ],
  },
  {
    icon: Lock,
    title: "Data Security",
    body: [
      "We take reasonable measures to protect your personal information against unauthorized access, loss, or misuse. No method of transmission or storage is completely secure, but we work to safeguard your data using appropriate technical and organizational measures.",
    ],
  },
  {
    icon: FileText,
    title: "Your Rights",
    body: [
      "You have the right to access, correct, or request deletion of your personal information. To exercise any of these rights, email us at contact@moroccoflawlesstravel.com and we will respond as soon as possible.",
    ],
  },
  {
    icon: Mail,
    title: "Contact Us",
    body: [
      `If you have any questions about this Privacy Policy or how we handle your information, please contact us at ${BRAND.email} or ${BRAND.phoneDisplay}.`,
    ],
  },
];

function PrivacyPolicyPage() {
  return (
    <div className="py-12 px-4 sm:px-8 max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center space-y-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          Privacy Policy
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          {BRAND.legalName} — {BRAND.registeredOffice}. Last updated October 22, 2026.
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
          <Link to="/terms">Terms & Conditions</Link>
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
