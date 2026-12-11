import { createFileRoute, Link } from "@tanstack/react-router";
import { HelpCircle, Phone, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { GENERAL_FAQ_GROUPS } from "@/lib/faq-data";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Morocco Tours FAQ | Frequently Asked Questions | Morocco Flawless Travel" },
      {
        name: "description",
        content:
          "Answers to common questions about Morocco tours: where to go, when to visit, safety, customization, Sahara and Atlas Mountains, culture, packing, tipping, and 24/7 emergency support.",
      },
      {
        property: "og:title",
        content: "Morocco Tours FAQ | Morocco Flawless Travel",
      },
      {
        property: "og:description",
        content:
          "Frequently asked questions about private Morocco tours — destinations, timing, safety, customization, the Sahara, culture, packing, and support.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="py-12 px-4 sm:px-8 max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 text-accent">
          <HelpCircle className="w-5 h-5" />
          <span className="text-xs font-semibold uppercase tracking-widest">
            Frequently Asked Questions
          </span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
          Frequently Asked Questions About Morocco Tours
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Everything you need to know about planning a private Morocco journey — from where to go
          and when to visit, to safety, customization, the Sahara, culture, packing, and
          on-the-ground support.
        </p>
      </div>

      {/* Topic groups */}
      <div className="space-y-8">
        {GENERAL_FAQ_GROUPS.map((group) => (
          <div key={group.id} className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground border-b border-border/60 pb-2">
              {group.title}
            </h2>
            <Accordion
              type="single"
              collapsible
              className="bg-card rounded-2xl border border-border/60 px-5"
            >
              {group.items.map((item, idx) => (
                <AccordionItem
                  key={`${group.id}-${idx}`}
                  value={`${group.id}-${idx}`}
                  className="border-border/60 last:border-b-0"
                >
                  <AccordionTrigger className="text-sm sm:text-base font-semibold text-foreground hover:text-accent hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="space-y-2">
                    {item.answer.map((para, i) => (
                      <p key={i} className="text-sm text-muted-foreground leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>

      {/* Emergency / contact band */}
      <div className="bg-secondary/40 border border-border/60 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <Phone className="w-5 h-5 text-accent shrink-0" />
            <p className="text-sm text-muted-foreground">
              Need urgent assistance during your trip? Our team is available{" "}
              <span className="font-semibold text-foreground">24/7</span> at{" "}
              <a href="tel:+212630373745" className="font-semibold text-accent hover:underline">
                +212 630 373 745
              </a>
              .
            </p>
          </div>
          <a
            href="https://wa.me/212630373745"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-accent/90 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* CTAs */}
      <div className="flex flex-wrap justify-center gap-4 pt-2">
        <Button
          asChild
          className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full"
        >
          <Link to="/custom-trip">
            <Sparkles className="w-4 h-4 mr-2" />
            Plan My Trip
          </Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/contact">Contact Our Team</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/services">Explore All Tours</Link>
        </Button>
      </div>
    </div>
  );
}
