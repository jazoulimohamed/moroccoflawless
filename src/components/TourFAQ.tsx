import { Link } from "@tanstack/react-router";
import { HelpCircle, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TOUR_FAQ_GROUPS } from "@/lib/faq-data";

/**
 * Shared tour FAQ — placed below package details on every tour detail page.
 * Compact, readable accordion rows. All 11 topic groups. Cancellation answers
 * link to the real /terms section. Payment figures aligned with Terms.
 */
export function TourFAQ() {
  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-8"
      aria-labelledby="tour-faq-heading"
    >
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 text-accent">
          <HelpCircle className="w-5 h-5" />
          <span className="text-xs font-semibold uppercase tracking-widest">
            Frequently Asked Questions
          </span>
        </div>
        <h2
          id="tour-faq-heading"
          className="font-serif text-2xl sm:text-3xl font-bold text-foreground"
        >
          Questions About This Trip
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Got questions about this trip? We've gathered the essential details right here to help you
          plan. If you have more questions, feel free to reach out to us.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {TOUR_FAQ_GROUPS.map((group) => (
          <div key={group.id} className="space-y-2">
            <h3 className="font-serif text-base sm:text-lg font-bold text-foreground px-1">
              {group.title}
            </h3>
            <Accordion
              type="single"
              collapsible
              className="bg-card rounded-xl border border-border/60 px-4"
            >
              {group.items.map((item, idx) => (
                <AccordionItem
                  key={`${group.id}-${idx}`}
                  value={`${group.id}-${idx}`}
                  className="border-border/60 last:border-b-0"
                >
                  <AccordionTrigger className="text-sm font-semibold text-foreground hover:text-accent hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="space-y-2">
                    {item.answer.map((para, i) => (
                      <p key={i} className="text-sm text-muted-foreground leading-relaxed">
                        {para}
                      </p>
                    ))}
                    {group.id === "bookings-payments" &&
                      item.question.startsWith("What is your cancellation") && (
                        <Link
                          to="/terms"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline pt-1"
                        >
                          View full Terms &amp; Conditions →
                        </Link>
                      )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>

      {/* Emergency contact */}
      <div className="max-w-3xl mx-auto bg-secondary/40 border border-border/60 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <Phone className="w-5 h-5 text-accent shrink-0" />
          <p className="text-sm text-muted-foreground">
            Need urgent assistance during your trip? Our team is available{" "}
            <span className="font-semibold text-foreground">24/7</span>.
          </p>
        </div>
        <a
          href="tel:+212630373745"
          className="shrink-0 inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-accent/90 transition-colors"
        >
          <Phone className="w-4 h-4" />
          +212 630 373 745
        </a>
      </div>
    </section>
  );
}
