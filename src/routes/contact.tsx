import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { sendCrmTrackingEvent } from "@/lib/crm-tracking";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Morocco Flawless Travel | Marrakech Office & Support" },
      {
        name: "description",
        content:
          "Get in touch with Morocco Flawless Travel in Marrakech. Call +212 630 373 745 or email contact@moroccoflawlesstravel.com for custom trip planning.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email) {
      toast.error("Please fill in required fields.");
      return;
    }

    const nameParts = contactForm.name.trim().split(/\s+/);
    const firstName = nameParts[0] ?? "";
    const lastName = nameParts.slice(1).join(" ");

    try {
      const response = await sendCrmTrackingEvent({
        formId: "contact-page-form",
        formName: "Contact Us Form",
        contact: { firstName, lastName, email: contactForm.email, phone: contactForm.phone },
        tripDetails: `Subject: ${contactForm.subject}. Message: ${contactForm.message}`,
        smsConsent,
      });

      if (!response.ok) throw new Error("Request failed");

      setSubmitted(true);
      toast.success("Thank you! Your message has been sent to our Marrakech team.");
    } catch {
      toast.error("We couldn't send your message. Please try again, or message us on WhatsApp.");
    }
  };

  return (
    <div className="py-12 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          Got a Question? We Are Here to Help!
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
          Contact Our Morocco Travel Expert
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed">
          Whether you would like to learn more about one of our tours, customize your own Morocco
          adventure, or simply have a question about traveling in Morocco, we're here to help. Fill
          out the form below and one of our Morocco travel experts will get back to you as soon as
          possible. No question is too small — we're happy to help you plan a trip that's perfect
          for you.
        </p>
        <p className="text-sm text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto">
          Not sure where to start? Tell us what you're looking for, and we'll help you create a
          memorable Morocco experience tailored to your interests, travel style, and schedule. For
          an even quicker response, chat with our team on WhatsApp. Our team is available 24/7 to
          assist you with your Morocco travel plans.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info Cards */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-card p-6 rounded-2xl border border-border/60 space-y-4 shadow-sm">
            <h3 className="font-serif text-lg font-bold text-foreground border-b border-border/50 pb-2">
              Marrakech Head Office
            </h3>

            <div className="space-y-3 text-xs text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground block font-semibold">Address</strong>
                  <span>Lot. Sidi Abbad N°341, Rdc Bureau N°4, Marrakech, Morocco</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground block font-semibold">Phone / WhatsApp</strong>
                  <a href="tel:+212630373745" className="hover:text-accent">
                    +212 630 373 745
                  </a>{" "}
                  ·{" "}
                  <a
                    href="https://wa.me/212630373745"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-accent"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground block font-semibold">Direct Email</strong>
                  <a href="mailto:contact@moroccoflawlesstravel.com" className="hover:text-accent">
                    contact@moroccoflawlesstravel.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground block font-semibold">Office Hours</strong>
                  <span>Monday – Saturday: 08:30 – 19:00 (GMT+1)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-accent/10 p-6 rounded-2xl border border-accent/30 text-center space-y-3">
            <MessageCircle className="w-8 h-8 text-accent mx-auto" />
            <h4 className="font-serif text-base font-bold text-foreground">
              Need a Quicker Response?
            </h4>
            <p className="text-xs text-muted-foreground">
              Chat with our team on WhatsApp for a rapid response. Our team is available 24/7 to
              assist you with your Morocco travel plans.
            </p>
            <Button
              asChild
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-bold w-full"
            >
              <a href="https://wa.me/212630373745" target="_blank" rel="noreferrer">
                Open WhatsApp Chat
              </a>
            </Button>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          {submitted ? (
            <div className="bg-card p-10 rounded-3xl border border-accent/40 shadow-xl text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-accent mx-auto" />
              <h3 className="font-serif text-2xl font-bold text-foreground">Message Received!</h3>
              <p className="text-xs text-muted-foreground">
                Thank you for reaching out. One of our Morocco travel experts will get back to you
                as soon as possible.
              </p>
              <Button
                onClick={() => setSubmitted(false)}
                variant="outline"
                className="rounded-full"
              >
                Send Another Message
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-card p-8 sm:p-10 rounded-3xl border border-border/80 shadow-xl space-y-6"
            >
              <h3 className="font-serif text-2xl font-bold text-foreground">
                Send Us a Direct Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Your Name *
                  </label>
                  <Input
                    required
                    placeholder="Full Name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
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
                    placeholder="Email Address"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Phone / WhatsApp
                  </label>
                  <Input
                    placeholder="+1 (555) 000-0000"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Subject
                  </label>
                  <select
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    className="w-full bg-background border border-input rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Tour Booking">Tour Booking Questions</option>
                    <option value="Custom Itinerary">Tailor-Made Custom Trip</option>
                    <option value="Airport Transfer">Car Rental & Chauffeur Service</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Your Message *
                </label>
                <Textarea
                  required
                  rows={4}
                  placeholder="How can we help you plan your Moroccan journey?"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="rounded-xl"
                />
              </div>

              {/* SMS Consent Checkbox */}
              <div className="space-y-1.5">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={smsConsent}
                    onChange={(e) => setSmsConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-input text-accent focus:ring-accent shrink-0"
                  />
                  <span className="text-xs text-muted-foreground leading-relaxed">
                    I agree to receive text messages from Morocco Flawless Travel about my trip
                    inquiry, itinerary and booking. Message frequency varies. Message and data rates
                    may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of
                    purchase. See our{" "}
                    <Link to="/privacy-policy" className="text-accent underline hover:no-underline">
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link to="/terms" className="text-accent underline hover:no-underline">
                      Terms & Conditions
                    </Link>
                    .
                  </span>
                </label>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-2xl font-bold h-12"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Inquiry
              </Button>
              <p className="text-center text-[11px] text-muted-foreground">
                By submitting this form, you agree to our{" "}
                <Link to="/privacy-policy" className="text-accent underline hover:no-underline">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link to="/terms" className="text-accent underline hover:no-underline">
                  Terms & Conditions
                </Link>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
